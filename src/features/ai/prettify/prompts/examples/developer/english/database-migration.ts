export const instructions = `
- 🔴 CRITICAL: Structure the document as a Database Migration Plan.
- Use Level 1 for the Migration Title.
- Use Level 2 for Schema Changes, Up Script, and Down Script (Rollback).
- Use SQL code blocks.
- Do NOT use emojis.
`;

export const example = [
  {
    "type": "heading",
    "level": 1,
    "text": "Migration Plan: Extract Address to Separate Table"
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Overview of Schema Changes"
  },
  {
    "type": "paragraph",
    "text": "Currently, user addresses are stored as flat columns (`street`, `city`, `zip`) on the `users` table. This migration extracts them into a normalized `addresses` table linked via a one-to-many relationship."
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Up Script (Apply)"
  },
  {
    "type": "code",
    "language": "sql",
    "text": "CREATE TABLE addresses (\n  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),\n  user_id UUID REFERENCES users(id) ON DELETE CASCADE,\n  street VARCHAR(255) NOT NULL,\n  city VARCHAR(100) NOT NULL,\n  zip_code VARCHAR(20) NOT NULL\n);\n\n-- Migrate existing data\nINSERT INTO addresses (user_id, street, city, zip_code)\nSELECT id, address_street, address_city, address_zip FROM users;\n\n-- Drop old columns\nALTER TABLE users DROP COLUMN address_street, DROP COLUMN address_city, DROP COLUMN address_zip;"
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Down Script (Rollback)"
  },
  {
    "type": "code",
    "language": "sql",
    "text": "-- Re-add columns\nALTER TABLE users ADD COLUMN address_street VARCHAR(255), ADD COLUMN address_city VARCHAR(100), ADD COLUMN address_zip VARCHAR(20);\n\n-- Restore data\nUPDATE users u SET address_street = a.street, address_city = a.city, address_zip = a.zip_code FROM addresses a WHERE u.id = a.user_id;\n\nDROP TABLE addresses;"
  }
];
export const instructions = `
- 🔴 CRITICAL: Structure the document to represent a database schema, JSON payload, or data model.
- Use Level 1 for the Database or System Name.
- Use Level 2 for specific Tables, Collections, or Interfaces.
- Use \`bulletItems\` to list columns or fields. Format them as: "**FieldName** (\`Type\`): Description".
- Preserve all data types, constraints (e.g., NOT NULL, PRIMARY KEY), and exact naming conventions verbatim.
- Do not use any emojis.
`;

export const example = [
  {
    "type": "heading",
    "level": 1,
    "text": "E-Commerce Database Schema"
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Overview"
  },
  {
    "type": "paragraph",
    "text": "This schema defines the core tables required for user management and order processing.\n\n---"
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Users Table"
  },
  {
    "type": "bullet_list_item",
    "text": "**id** (`UUID`): Primary Key. Unique identifier for the user."
  },
  {
    "type": "bullet_list_item",
    "text": "**Email** (`VARCHAR 255`): Unique. User's email address."
  },
  {
    "type": "bullet_list_item",
    "text": "**password_hash** (`VARCHAR 255`): Bcrypt hashed password."
  },
  {
    "type": "bullet_list_item",
    "text": "**Created_at** (`TIMESTAMP`): Default `CURRENT_TIMESTAMP`."
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Orders Table"
  },
  {
    "type": "bullet_list_item",
    "text": "**id** (`UUID`): Primary Key."
  },
  {
    "type": "bullet_list_item",
    "text": "**user_id** (`UUID`): Foreign Key referencing `Users.id`."
  },
  {
    "type": "bullet_list_item",
    "text": "**total_amount** (`DECIMAL 10,2`): The total cost of the order."
  },
  {
    "type": "bullet_list_item",
    "text": "**status** (`ENUM`): 'PENDING', 'SHIPPED', 'DELIVERED', or 'CANCELLED'."
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Relationships"
  },
  {
    "type": "quote",
    "text": "**Note:** A User can have many Orders (One-to-Many). An Order belongs to exactly one User."
  }
];


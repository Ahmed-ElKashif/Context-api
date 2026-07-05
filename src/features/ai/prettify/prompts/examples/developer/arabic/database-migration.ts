export const instructions = `
- 🔴 هام جداً: قم بهيكلة المستند كخطة ترحيل قاعدة بيانات (Database Migration Plan).
- استخدم المستوى 1 لعنوان الترحيل.
- استخدم المستوى 2 لتغييرات المخطط، البرنامج النصي التصاعدي (Up Script)، والبرنامج النصي التنازلي (Down Script/Rollback).
- استخدم كتل برمجية لـ SQL.
- لا تستخدم أي رموز تعبيرية (emojis).
`;

export const example = [
  {
    "type": "heading",
    "level": 1,
    "text": "خطة الترحيل: استخراج العنوان إلى جدول منفصل"
  },
  {
    "type": "heading",
    "level": 2,
    "text": "نظرة عامة على تغييرات المخطط"
  },
  {
    "type": "paragraph",
    "text": "حالياً، يتم تخزين عناوين المستخدمين كأعمدة مسطحة (`street`، `city`، `zip`) في جدول `users`. يستخرج هذا الترحيل هذه الأعمدة إلى جدول `addresses` مُسوى (Normalized) مرتبط عبر علاقة واحد إلى متعدد."
  },
  {
    "type": "heading",
    "level": 2,
    "text": "البرنامج النصي التصاعدي (التطبيق)"
  },
  {
    "type": "code",
    "language": "sql",
    "text": "CREATE TABLE addresses (\n  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),\n  user_id UUID REFERENCES users(id) ON DELETE CASCADE,\n  street VARCHAR(255) NOT NULL,\n  city VARCHAR(100) NOT NULL,\n  zip_code VARCHAR(20) NOT NULL\n);\n\n-- Migrate existing data\nINSERT INTO addresses (user_id, street, city, zip_code)\nSELECT id, address_street, address_city, address_zip FROM users;\n\n-- Drop old columns\nALTER TABLE users DROP COLUMN address_street, DROP COLUMN address_city, DROP COLUMN address_zip;"
  },
  {
    "type": "heading",
    "level": 2,
    "text": "البرنامج النصي التنازلي (التراجع)"
  },
  {
    "type": "code",
    "language": "sql",
    "text": "-- Re-add columns\nALTER TABLE users ADD COLUMN address_street VARCHAR(255), ADD COLUMN address_city VARCHAR(100), ADD COLUMN address_zip VARCHAR(20);\n\n-- Restore data\nUPDATE users u SET address_street = a.street, address_city = a.city, address_zip = a.zip_code FROM addresses a WHERE u.id = a.user_id;\n\nDROP TABLE addresses;"
  }
];
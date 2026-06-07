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
    "heading": "E-Commerce Database Schema",
    "level": 1
  },
  {
    "heading": "Overview",
    "level": 2,
    "content": "This schema defines the core tables required for user management and order processing.\n\n---"
  },
  {
    "heading": "Users Table",
    "level": 2,
    "bulletItems": [
      "**id** (\`UUID\`): Primary Key. Unique identifier for the user.",
      "**email** (\`VARCHAR 255\`): Unique. User's email address.",
      "**password_hash** (\`VARCHAR 255\`): Bcrypt hashed password.",
      "**created_at** (\`TIMESTAMP\`): Default \`CURRENT_TIMESTAMP\`."
    ]
  },
  {
    "heading": "Orders Table",
    "level": 2,
    "bulletItems": [
      "**id** (\`UUID\`): Primary Key.",
      "**user_id** (\`UUID\`): Foreign Key referencing \`Users.id\`.",
      "**total_amount** (\`DECIMAL 10,2\`): The total cost of the order.",
      "**status** (\`ENUM\`): 'PENDING', 'SHIPPED', 'DELIVERED', or 'CANCELLED'."
    ]
  },
  {
    "heading": "Relationships",
    "level": 2,
    "content": "> **Note:** A User can have many Orders (One-to-Many). An Order belongs to exactly one User."
  }
];


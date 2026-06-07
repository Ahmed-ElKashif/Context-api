export const instructions = `
- Code-related content MUST be preserved verbatim and placed inside Markdown fenced blocks.
- API endpoints should be level 3 sections with method in the heading.
- Parameters and request bodies should be formatted as tables or bolded \`bulletItems\`.
- Installation/setup steps should be \`numberedItems\`.
- Do not use any emojis.
`;

export const example = [
  {
    "heading": "User API Module Documentation",
    "level": 1
  },
  {
    "heading": "Overview",
    "level": 2,
    "content": "This module handles all user-related operations, including authentication, profile management, and role assignment. It uses JWT for authentication.\n\n---"
  },
  {
    "heading": "Installation",
    "level": 2,
    "numberedItems": [
      "1. **Clone:** Clone the repository from GitHub.",
      "2. **Install:** Run \`npm install\` to fetch dependencies.",
      "3. **Configure:** Set the \`JWT_SECRET\` in your \`.env\` file.",
      "4. **Run:** Run \`npm run dev\` to start the local server."
    ]
  },
  {
    "heading": "API Endpoints",
    "level": 2,
    "content": "---\n"
  },
  {
    "heading": "GET /api/users",
    "level": 3,
    "content": "Fetches a list of all active users in the system.\n\n> **Note:** Requires Admin privileges."
  },
  {
    "heading": "Query Parameters",
    "level": 4,
    "content": "| Parameter | Required | Default | Description |\n| --- | --- | --- | --- |\n| **limit** | No | 50 | Maximum number of records to return. |\n| **offset** | No | 0 | Pagination offset. |"
  },
  {
    "heading": "Response Example",
    "level": 4,
    "content": "Returns a \`200 OK\` with a JSON array of user objects."
  },
  {
    "heading": "Code Snippet",
    "level": 3,
    "content": "\`\`\`javascript\nfunction fetchUsers(req, res) {\n  const limit = req.query.limit || 50;\n  const offset = req.query.offset || 0;\n  return db.query('SELECT * FROM users LIMIT ? OFFSET ?', [limit, offset]);\n}\n\`\`\`"
  },
  {
    "heading": "Error Codes",
    "level": 2,
    "bulletItems": [
      "**401 Unauthorized:** Missing or invalid JWT token.",
      "**403 Forbidden:** User does not have Admin privileges.",
      "**500 Internal Server Error:** Database connection failed."
    ]
  }
];


export const instructions = `
- Code-related content MUST be preserved verbatim and placed inside Markdown fenced blocks.
- API endpoints should be level 3 sections with method in the heading.
- Parameters and request bodies should be formatted as tables or bolded \`bulletItems\`.
- Installation/setup steps should be \`numberedItems\`.
- Do not use any emojis.
`;

export const example = [
  {
    "type": "heading",
    "level": 1,
    "text": "User API Module Documentation"
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Overview"
  },
  {
    "type": "paragraph",
    "text": "This module handles all user-related operations, including authentication, profile management, and role assignment. It uses JWT for authentication.\n\n---"
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Installation"
  },
  {
    "type": "numbered_list_item",
    "text": "**Clone:** Clone the repository from GitHub."
  },
  {
    "type": "numbered_list_item",
    "text": "**Install:** Run `npm install` to fetch dependencies."
  },
  {
    "type": "numbered_list_item",
    "text": "**Configure:** Set the `JWT_SECRET` in your `.env` file."
  },
  {
    "type": "numbered_list_item",
    "text": "**Run:** Run `npm run dev` to start the local server."
  },
  {
    "type": "heading",
    "level": 2,
    "text": "API Endpoints"
  },
  {
    "type": "paragraph",
    "text": "---"
  },
  {
    "type": "heading",
    "level": 3,
    "text": "GET /api/users"
  },
  {
    "type": "paragraph",
    "text": "Fetches a list of all active users in the system.\n\n> **Note:** Requires Admin privileges."
  },
  {
    "type": "heading",
    "level": 4,
    "text": "Query Parameters"
  },
  {
    "type": "table",
    "headers": [
      "Parameter",
      "Required",
      "Default",
      "Description"
    ],
    "rows": [
      [
        "**limit**",
        "No",
        "50",
        "Maximum number of records to return."
      ],
      [
        "**offset**",
        "No",
        "0",
        "Pagination offset."
      ]
    ]
  },
  {
    "type": "heading",
    "level": 4,
    "text": "Response Example"
  },
  {
    "type": "paragraph",
    "text": "Returns a `200 OK` with a JSON array of user objects."
  },
  {
    "type": "heading",
    "level": 3,
    "text": "Code Snippet"
  },
  {
    "type": "code",
    "language": "javascript",
    "text": "function fetchUsers(req, res) {\n  const limit = req.query.limit || 50;\n  const offset = req.query.offset || 0;\n  return db.query('SELECT * FROM users LIMIT ? OFFSET ?', [limit, offset]);\n}"
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Error Codes"
  },
  {
    "type": "bullet_list_item",
    "text": "**401 Unauthorized:** Missing or invalid JWT token."
  },
  {
    "type": "bullet_list_item",
    "text": "**403 Forbidden:** User does not have Admin privileges."
  },
  {
    "type": "bullet_list_item",
    "text": "**500 Internal Server Error:** Database connection failed."
  }
];


export const instructions = `
- Code-related content MUST be preserved verbatim.
- API endpoints should be level 3 sections with method in the heading.
- Parameters and request bodies should be bulletItems.
- Installation/setup steps should be numberedItems.
`;

export const example = [
  {
    "heading": "User API Module Documentation",
    "level": 1
  },
  {
    "heading": "Overview",
    "level": 2,
    "content": "This module handles all user-related operations, including authentication, profile management, and role assignment. It uses JWT for authentication."
  },
  {
    "heading": "Installation",
    "level": 2,
    "numberedItems": [
      "<b>Clone:</b> Clone the repository from GitHub.",
      "<b>Install:</b> Run <i>npm install</i> to fetch dependencies.",
      "<b>Configure:</b> Set the <i>JWT_SECRET</i> in your .env file.",
      "<b>Run:</b> Run <i>npm run dev</i> to start the local server."
    ]
  },
  {
    "heading": "API Endpoints",
    "level": 2
  },
  {
    "heading": "GET /api/users",
    "level": 3,
    "content": "Fetches a list of all active users in the system. Requires Admin privileges."
  },
  {
    "heading": "Query Parameters",
    "level": 4,
    "bulletItems": [
      "<b>limit:</b> (Optional) Maximum number of records to return. Default is 50.",
      "<b>offset:</b> (Optional) Pagination offset. Default is 0."
    ]
  },
  {
    "heading": "Response Example",
    "level": 4,
    "content": "Returns a 200 OK with a JSON array of user objects."
  },
  {
    "heading": "Code Snippet",
    "level": 3,
    "content": "function fetchUsers(req, res) {\n  const limit = req.query.limit || 50;\n  const offset = req.query.offset || 0;\n  return db.query('SELECT * FROM users LIMIT ? OFFSET ?', [limit, offset]);\n}"
  },
  {
    "heading": "Error Codes",
    "level": 2,
    "bulletItems": [
      "<b>401 Unauthorized:</b> Missing or invalid JWT token.",
      "<b>403 Forbidden:</b> User does not have Admin privileges.",
      "<b>500 Internal Server Error:</b> Database connection failed."
    ]
  }
];

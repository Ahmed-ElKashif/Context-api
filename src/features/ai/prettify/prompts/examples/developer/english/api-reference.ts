export const instructions = `
- 🔴 CRITICAL: Structure the document as an API Reference.
- Use Level 1 for the Endpoint Title.
- Use Level 2 for Request Headers, Query Parameters, and Response formats.
- Use fenced code blocks for JSON payloads.
- Do NOT use emojis.
`;

export const example = [
  {
    "type": "heading",
    "level": 1,
    "text": "API Reference: Create New Workspace"
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Endpoint"
  },
  {
    "type": "paragraph",
    "text": "**POST** `/api/v2/workspaces`"
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Description"
  },
  {
    "type": "paragraph",
    "text": "Creates a new isolated workspace for a team. The user making the request will automatically be assigned the `OWNER` role for the new workspace."
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Request Headers"
  },
  {
    "type": "bullet_list_item",
    "text": "Authorization:** Bearer <token> (Required)"
  },
  {
    "type": "bullet_list_item",
    "text": "Content-Type:** application/json (Required)"
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Request Body"
  },
  {
    "type": "code",
    "language": "json",
    "text": "{\n  \"name\": \"Engineering Sandbox\",\n  \"plan_tier\": \"enterprise\",\n  \"allow_guests\": false\n}"
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Response (201 Created)"
  },
  {
    "type": "code",
    "language": "json",
    "text": "{\n  \"id\": \"ws_9a8b7c6d\",\n  \"name\": \"Engineering Sandbox\",\n  \"created_at\": \"2026-10-15T14:30:00Z\"\n}"
  }
];
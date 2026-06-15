export const instructions = `
- 🔴 CRITICAL: Structure the document as an API Reference.
- Use Level 1 for the Endpoint Title.
- Use Level 2 for Request Headers, Query Parameters, and Response formats.
- Use fenced code blocks for JSON payloads.
- Do NOT use emojis.
`;

export const example = [
  { "heading": "API Reference: Create New Workspace", "level": 1 },
  { "heading": "Endpoint", "level": 2, "content": "**POST** `/api/v2/workspaces`" },
  { "heading": "Description", "level": 2, "content": "Creates a new isolated workspace for a team. The user making the request will automatically be assigned the `OWNER` role for the new workspace." },
  { "heading": "Request Headers", "level": 2, "bulletItems": ["**Authorization:** Bearer <token> (Required)", "**Content-Type:** application/json (Required)"] },
  { "heading": "Request Body", "level": 2, "content": "\`\`\`json\n{\n  \"name\": \"Engineering Sandbox\",\n  \"plan_tier\": \"enterprise\",\n  \"allow_guests\": false\n}\n\`\`\`" },
  { "heading": "Response (201 Created)", "level": 2, "content": "\`\`\`json\n{\n  \"id\": \"ws_9a8b7c6d\",\n  \"name\": \"Engineering Sandbox\",\n  \"created_at\": \"2026-10-15T14:30:00Z\"\n}\n\`\`\`" }
];
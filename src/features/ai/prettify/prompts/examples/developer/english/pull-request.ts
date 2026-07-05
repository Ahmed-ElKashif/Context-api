export const instructions = `
- 🔴 CRITICAL: Structure the document as a Pull Request (PR) description.
- Use Level 1 for the PR Title.
- Use Level 2 for "What Changed", "Why is this needed", and "Testing Steps".
- Use numberedItems for the testing steps.
- Use a code block (using \`\`\`bash or similar) for any commands.
- Do NOT use emojis.
`;

export const example = [
  {
    "type": "heading",
    "level": 1,
    "text": "PR: Refactor Authentication Middleware to support JWT Rotation"
  },
  {
    "type": "heading",
    "level": 2,
    "text": "What Changed"
  },
  {
    "type": "bullet_list_item",
    "text": "Extracted token validation logic into a dedicated **TokenService** class."
  },
  {
    "type": "bullet_list_item",
    "text": "Implemented refresh token endpoints in `auth.controller.ts`."
  },
  {
    "type": "bullet_list_item",
    "text": "Updated the database schema to store hashed refresh tokens."
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Why is this needed?"
  },
  {
    "type": "paragraph",
    "text": "Previously, access tokens had a long lifespan (24 hours) without a rotation strategy. This posed a security risk. By implementing short-lived access tokens (15 mins) and long-lived refresh tokens (7 days), we significantly reduce the blast radius of a compromised token. Fixes #402."
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Testing Steps"
  },
  {
    "type": "numbered_list_item",
    "text": "Check out this branch: `git checkout feature/jwt-rotation`"
  },
  {
    "type": "numbered_list_item",
    "text": "Run the database migrations locally."
  },
  {
    "type": "numbered_list_item",
    "text": "Start the server and login to receive the new token payload."
  },
  {
    "type": "numbered_list_item",
    "text": "Wait 15 minutes for the access token to expire, then trigger an API call to verify the automatic refresh flow."
  },
  {
    "type": "heading",
    "level": 3,
    "text": "Commands"
  },
  {
    "type": "code",
    "language": "bash",
    "text": "npm run typeorm migration:run\nnpm run test:e2e"
  }
];
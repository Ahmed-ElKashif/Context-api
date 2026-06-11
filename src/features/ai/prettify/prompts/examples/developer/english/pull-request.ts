export const instructions = `
- 🔴 CRITICAL: Structure the document as a Pull Request (PR) description.
- Use Level 1 for the PR Title.
- Use Level 2 for "What Changed", "Why is this needed", and "Testing Steps".
- Use numberedItems for the testing steps.
- Use a code block (using \`\`\`bash or similar) for any commands.
- Do NOT use emojis.
`;

export const example = [
  { "heading": "PR: Refactor Authentication Middleware to support JWT Rotation", "level": 1 },
  { "heading": "What Changed", "level": 2, "bulletItems": ["Extracted token validation logic into a dedicated **TokenService** class.", "Implemented refresh token endpoints in `auth.controller.ts`.", "Updated the database schema to store hashed refresh tokens."] },
  { "heading": "Why is this needed?", "level": 2, "content": "Previously, access tokens had a long lifespan (24 hours) without a rotation strategy. This posed a security risk. By implementing short-lived access tokens (15 mins) and long-lived refresh tokens (7 days), we significantly reduce the blast radius of a compromised token. Fixes #402." },
  { "heading": "Testing Steps", "level": 2, "numberedItems": ["1. Check out this branch: `git checkout feature/jwt-rotation`", "2. Run the database migrations locally.", "3. Start the server and login to receive the new token payload.", "4. Wait 15 minutes for the access token to expire, then trigger an API call to verify the automatic refresh flow."] },
  { "heading": "Commands", "level": 3, "content": "\`\`\`bash\nnpm run typeorm migration:run\nnpm run test:e2e\n\`\`\`" }
];
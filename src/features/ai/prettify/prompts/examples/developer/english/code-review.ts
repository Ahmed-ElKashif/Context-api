export const instructions = `
- 🔴 CRITICAL: Structure the document as Code Review Feedback.
- Use Level 1 for the PR/Review title.
- Use Level 2 for General Feedback, Specific File Comments, and Security Concerns.
- Use blockquotes (>) to quote specific code lines.
- Do NOT use emojis.
`;

export const example = [
  { "heading": "Code Review: Add Stripe Webhook Handler (#304)", "level": 1 },
  { "heading": "General Feedback", "level": 2, "content": "Overall, the logic looks solid and the test coverage is excellent. However, there are a few critical security issues regarding how the webhook signature is validated that must be addressed before merging." },
  { "heading": "File: src/webhooks/stripe.controller.ts", "level": 2, "content": "> `const event = JSON.parse(req.body);`\n\n**Major Issue:** You cannot parse the body before verifying the signature. Stripe requires the raw, unparsed buffer to compute the HMAC. If you parse it first, the formatting changes and the signature validation will consistently fail in production." },
  { "heading": "File: src/services/subscription.service.ts", "level": 2, "content": "> `await this.db.query(`UPDATE users SET status = '${status}' WHERE id = ${userId}`);`\n\n**Security Flaw:** This is vulnerable to SQL injection. Please refactor this to use parameterized queries instead of string interpolation." },
  { "heading": "Verdict", "level": 2, "content": "**Status:** Changes Requested. Please ping me once the raw buffer issue is fixed." }
];
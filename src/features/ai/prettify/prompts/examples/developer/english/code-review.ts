export const instructions = `
- 🔴 CRITICAL: Structure the document as Code Review Feedback.
- Use Level 1 for the PR/Review title.
- Use Level 2 for General Feedback, Specific File Comments, and Security Concerns.
- Use blockquotes (>) to quote specific code lines.
- Do NOT use emojis.
`;

export const example = [
  {
    "type": "heading",
    "level": 1,
    "text": "Code Review: Add Stripe Webhook Handler (#304)"
  },
  {
    "type": "heading",
    "level": 2,
    "text": "General Feedback"
  },
  {
    "type": "paragraph",
    "text": "Overall, the logic looks solid and the test coverage is excellent. However, there are a few critical security issues regarding how the webhook signature is validated that must be addressed before merging."
  },
  {
    "type": "heading",
    "level": 2,
    "text": "File: src/webhooks/stripe.controller.ts"
  },
  {
    "type": "quote",
    "text": "`const event = JSON.parse(req.body);`\n\n**Major Issue:** You cannot parse the body before verifying the signature. Stripe requires the raw, unparsed buffer to compute the HMAC. If you parse it first, the formatting changes and the signature validation will consistently fail in production."
  },
  {
    "type": "heading",
    "level": 2,
    "text": "File: src/services/subscription.service.ts"
  },
  {
    "type": "quote",
    "text": "`await this.db.query(`UPDATE users SET status = '${status}' WHERE id = ${userId}`);`\n\n**Security Flaw:** This is vulnerable to SQL injection. Please refactor this to use parameterized queries instead of string interpolation."
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Verdict"
  },
  {
    "type": "paragraph",
    "text": "**Status:** Changes Requested. Please ping me once the raw buffer issue is fixed."
  }
];
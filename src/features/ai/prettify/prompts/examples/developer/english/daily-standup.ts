export const instructions = `
- 🔴 CRITICAL: Structure the document as Daily Standup Notes.
- Use Level 1 for the Date and Team.
- Use Level 2 for individual team members.
- Use bulletItems representing "Yesterday", "Today", and "Blockers".
- Do NOT use emojis.
`;

export const example = [
  { "heading": "Daily Standup: Core Platform Team - Nov 12", "level": 1 },
  { "heading": "Alex (Frontend)", "level": 2, "bulletItems": ["**Yesterday:** Finished the UI components for the new settings page.", "**Today:** Wiring up the Redux state to the components and writing unit tests.", "**Blockers:** None."] },
  { "heading": "Jordan (Backend)", "level": 2, "bulletItems": ["**Yesterday:** Optimized the slow database queries on the analytics dashboard.", "**Today:** Reviewing PRs and starting work on the Stripe webhook integration.", "**Blockers:** I need the updated API keys for the Stripe staging environment from DevOps."] },
  { "heading": "Taylor (QA)", "level": 2, "bulletItems": ["**Yesterday:** Wrote automated Cypress tests for the user registration flow.", "**Today:** Running regression tests on the release candidate.", "**Blockers:** The staging database keeps dropping connections, halting my automated suite."] }
];
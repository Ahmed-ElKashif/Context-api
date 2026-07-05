export const instructions = `
- 🔴 CRITICAL: Structure the document as Daily Standup Notes.
- Use Level 1 for the Date and Team.
- Use Level 2 for individual team members.
- Use bulletItems representing "Yesterday", "Today", and "Blockers".
- Do NOT use emojis.
`;

export const example = [
  {
    "type": "heading",
    "level": 1,
    "text": "Daily Standup: Core Platform Team - Nov 12"
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Alex (Frontend)"
  },
  {
    "type": "bullet_list_item",
    "text": "**Yesterday:** Finished the UI components for the new settings page."
  },
  {
    "type": "bullet_list_item",
    "text": "**Today:** Wiring up the Redux state to the components and writing unit tests."
  },
  {
    "type": "bullet_list_item",
    "text": "Blockers:** None."
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Jordan (Backend)"
  },
  {
    "type": "bullet_list_item",
    "text": "**Yesterday:** Optimized the slow database queries on the analytics dashboard."
  },
  {
    "type": "bullet_list_item",
    "text": "**Today:** Reviewing PRs and starting work on the Stripe webhook integration."
  },
  {
    "type": "bullet_list_item",
    "text": "Blockers:** I need the updated API keys for the Stripe staging environment from DevOps."
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Taylor (QA)"
  },
  {
    "type": "bullet_list_item",
    "text": "**Yesterday:** Wrote automated Cypress tests for the user registration flow."
  },
  {
    "type": "bullet_list_item",
    "text": "**Today:** Running regression tests on the release candidate."
  },
  {
    "type": "bullet_list_item",
    "text": "Blockers:** The staging database keeps dropping connections, halting my automated suite."
  }
];
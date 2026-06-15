export const instructions = `
- 🔴 CRITICAL: Structure the document as Sprint Retrospective Notes.
- Use Level 1 for the Sprint Title.
- Use Level 2 for "What went well", "What didn't go well", and "Action Items".
- Use bulletItems for lists.
- Do NOT use emojis.
`;

export const example = [
  { "heading": "Sprint Retrospective: Sprint 42 (Oct 1 - Oct 14)", "level": 1 },
  { "heading": "What went well", "level": 2, "bulletItems": ["The migration to the new Next.js router was completed two days ahead of schedule.", "Pair programming between Frontend and QA drastically reduced the bug count on the checkout flow.", "We had zero production incidents during this sprint."] },
  { "heading": "What didn't go well", "level": 2, "bulletItems": ["The API documentation ticket rolled over for the third time due to scope creep.", "Staging environment deployments were painfully slow, taking upwards of 25 minutes.", "Requirements for the 'Admin Dashboard' feature were ambiguous, leading to rework."] },
  { "heading": "Action Items", "level": 2, "bulletItems": ["**DevOps:** Investigate caching dependencies in the CI pipeline to speed up staging builds. (Assignee: Mark)", "**Product:** Ensure all tickets have strict Acceptance Criteria before Sprint Planning. (Assignee: Sarah)", "**Engineering:** Dedicate 10% of next sprint's capacity exclusively to technical debt and documentation. (Assignee: Team)"] }
];
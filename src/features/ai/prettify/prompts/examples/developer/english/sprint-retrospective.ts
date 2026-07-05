export const instructions = `
- 🔴 CRITICAL: Structure the document as Sprint Retrospective Notes.
- Use Level 1 for the Sprint Title.
- Use Level 2 for "What went well", "What didn't go well", and "Action Items".
- Use bulletItems for lists.
- Do NOT use emojis.
`;

export const example = [
  {
    "type": "heading",
    "level": 1,
    "text": "Sprint Retrospective: Sprint 42 (Oct 1 - Oct 14)"
  },
  {
    "type": "heading",
    "level": 2,
    "text": "What went well"
  },
  {
    "type": "bullet_list_item",
    "text": "The migration to the new Next.js router was completed two days ahead of schedule."
  },
  {
    "type": "bullet_list_item",
    "text": "Pair programming between Frontend and QA drastically reduced the bug count on the checkout flow."
  },
  {
    "type": "bullet_list_item",
    "text": "We had zero production incidents during this sprint."
  },
  {
    "type": "heading",
    "level": 2,
    "text": "What didn't go well"
  },
  {
    "type": "bullet_list_item",
    "text": "The API documentation ticket rolled over for the third time due to scope creep."
  },
  {
    "type": "bullet_list_item",
    "text": "Staging environment deployments were painfully slow, taking upwards of 25 minutes."
  },
  {
    "type": "bullet_list_item",
    "text": "Requirements for the 'Admin Dashboard' feature were ambiguous, leading to rework."
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Action Items"
  },
  {
    "type": "bullet_list_item",
    "text": "DevOps:** Investigate caching dependencies in the CI pipeline to speed up staging builds. (Assignee: Mark)"
  },
  {
    "type": "bullet_list_item",
    "text": "**Product:** Ensure all tickets have strict Acceptance Criteria before Sprint Planning. (Assignee: Sarah)"
  },
  {
    "type": "bullet_list_item",
    "text": "Engineering:** Dedicate 10% of next sprint's capacity exclusively to technical debt and documentation. (Assignee: Team)"
  }
];
export const instructions = `
- Group attendees in \`bulletItems\`.
- Group action items in \`numberedItems\` with the assignee bolded.
- Group decisions and parked items in \`bulletItems\`.
- Emphasize statuses using **bold**.
- Do not use any emojis.
`;

export const example = [
  {
    "type": "heading",
    "level": 1,
    "text": "Weekly Engineering Sync - June 4"
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Meeting Details"
  },
  {
    "type": "bullet_list_item",
    "text": "Date:** June 4, 2026"
  },
  {
    "type": "bullet_list_item",
    "text": "**Time:** 10:00 AM - 11:00 AM EST"
  },
  {
    "type": "bullet_list_item",
    "text": "Facilitator:** Sarah (Scrum Master)"
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Attendees"
  },
  {
    "type": "bullet_list_item",
    "text": "Alice (Product)"
  },
  {
    "type": "bullet_list_item",
    "text": "Bob (Engineering)"
  },
  {
    "type": "bullet_list_item",
    "text": "Charlie (Design)"
  },
  {
    "type": "bullet_list_item",
    "text": "David (QA - Absent)"
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Discussion Topics"
  },
  {
    "type": "paragraph",
    "text": "---"
  },
  {
    "type": "heading",
    "level": 3,
    "text": "1. Launch Timeline"
  },
  {
    "type": "paragraph",
    "text": "**Status: At Risk**\n\nDiscussed the potential risks for launching next week. Backend is ready, but frontend needs more QA. We reviewed the staging metrics and noted a spike in memory usage."
  },
  {
    "type": "heading",
    "level": 3,
    "text": "2. Security Audit Results"
  },
  {
    "type": "paragraph",
    "text": "**Status: Resolved**\n\nThe third-party audit returned 2 medium vulnerabilities related to outdated npm packages."
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Key Decisions"
  },
  {
    "type": "paragraph",
    "text": "---"
  },
  {
    "type": "bullet_list_item",
    "text": "Launch is officially pushed back by one week to June 14."
  },
  {
    "type": "bullet_list_item",
    "text": "We will migrate to pnpm next quarter to handle dependency trees better."
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Action Items"
  },
  {
    "type": "numbered_list_item",
    "text": "**@Bob:** Finalize the database migration script by Friday."
  },
  {
    "type": "numbered_list_item",
    "text": "**@Charlie:** Send the updated Figma assets to the team."
  },
  {
    "type": "numbered_list_item",
    "text": "**@Alice:** Update the stakeholders regarding the timeline shift."
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Parked Items (For Next Meeting)"
  },
  {
    "type": "bullet_list_item",
    "text": "Discuss the Q4 roadmap for the mobile app."
  },
  {
    "type": "bullet_list_item",
    "text": "Evaluate moving from AWS to GCP for cost savings."
  }
];


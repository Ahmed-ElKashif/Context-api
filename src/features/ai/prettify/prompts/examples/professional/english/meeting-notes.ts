export const instructions = `
- Group attendees in \`bulletItems\`.
- Group action items in \`numberedItems\` with the assignee bolded.
- Group decisions and parked items in \`bulletItems\`.
- Emphasize statuses using **bold**.
- Do not use any emojis.
`;

export const example = [
  {
    "heading": "Weekly Engineering Sync - June 4",
    "level": 1
  },
  {
    "heading": "Meeting Details",
    "level": 2,
    "bulletItems": [
      "**Date:** June 4, 2026",
      "**Time:** 10:00 AM - 11:00 AM EST",
      "**Facilitator:** Sarah (Scrum Master)"
    ]
  },
  {
    "heading": "Attendees",
    "level": 2,
    "bulletItems": [
      "Alice (Product)",
      "Bob (Engineering)",
      "Charlie (Design)",
      "David (QA - Absent)"
    ]
  },
  {
    "heading": "Discussion Topics",
    "level": 2,
    "content": "---\n"
  },
  {
    "heading": "1. Launch Timeline",
    "level": 3,
    "content": "**Status: At Risk**\n\nDiscussed the potential risks for launching next week. Backend is ready, but frontend needs more QA. We reviewed the staging metrics and noted a spike in memory usage."
  },
  {
    "heading": "2. Security Audit Results",
    "level": 3,
    "content": "**Status: Resolved**\n\nThe third-party audit returned 2 medium vulnerabilities related to outdated npm packages."
  },
  {
    "heading": "Key Decisions",
    "level": 2,
    "content": "---\n",
    "bulletItems": [
      "Launch is officially pushed back by one week to June 14.",
      "We will migrate to pnpm next quarter to handle dependency trees better."
    ]
  },
  {
    "heading": "Action Items",
    "level": 2,
    "numberedItems": [
      "1. **@Bob:** Finalize the database migration script by Friday.",
      "2. **@Charlie:** Send the updated Figma assets to the team.",
      "3. **@Alice:** Update the stakeholders regarding the timeline shift."
    ]
  },
  {
    "heading": "Parked Items (For Next Meeting)",
    "level": 2,
    "bulletItems": [
      "Discuss the Q4 roadmap for the mobile app.",
      "Evaluate moving from AWS to GCP for cost savings."
    ]
  }
];


export const instructions = `
- Each message in the thread MUST be a level 2 section.
- The sender and timestamp should be in the heading of the section.
- The actual message content goes into the 'content' field. Use **bold** and *italics* for emphasis.
- If there are attachments or CCs mentioned, format them as bulletItems beneath the content with bolded keys (e.g. **To:**).
- Do not use any emojis.
`;

export const example = [
  {
    "type": "heading",
    "level": 1,
    "text": "Thread: Urgent - Q3 Product Launch Delay"
  },
  {
    "type": "heading",
    "level": 2,
    "text": "From: Alice Smith (June 4, 2026, 10:00 AM)"
  },
  {
    "type": "paragraph",
    "text": "**Message:**\n\nHi team, I just reviewed the latest QA report. We have 3 critical P0 bugs blocking the launch. We need to delay the release by at least one week to ensure platform stability.\n\n---"
  },
  {
    "type": "bullet_list_item",
    "text": "**To:** Engineering Team; Product Team"
  },
  {
    "type": "bullet_list_item",
    "text": "Attachments:** QA_Report_v2.pdf"
  },
  {
    "type": "heading",
    "level": 2,
    "text": "From: Bob Jones (June 4, 2026, 10:15 AM)"
  },
  {
    "type": "paragraph",
    "text": "I agree with Alice. My team is currently investigating the database deadlock issue that caused the staging environment to crash. I'll have an update by EOD.\n\n---"
  },
  {
    "type": "bullet_list_item",
    "text": "**To:** Alice Smith; Engineering Team"
  },
  {
    "type": "heading",
    "level": 2,
    "text": "From: Charlie Davis (June 4, 2026, 10:45 AM)"
  },
  {
    "type": "paragraph",
    "text": "Thanks Alice. Let's communicate this to the stakeholders immediately. Bob, please let me know if you need DevOps to provision more resources for the investigation."
  },
  {
    "type": "bullet_list_item",
    "text": "**To:** Alice Smith; Bob Jones"
  },
  {
    "type": "bullet_list_item",
    "text": "CC:** Executive Board"
  }
];


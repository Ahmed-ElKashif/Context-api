export const instructions = `
- 🔴 CRITICAL: Structure the document as an Onboarding Checklist.
- Use Level 1 for the main Title.
- Use Level 2 for the Employee Details block.
- Use Level 2 for chronological phases (e.g., Pre-Arrival, Day One, First Week, First 30 Days).
- Use \`numberedItems\` combined with markdown checkboxes (e.g., "[ ] Task") to create an actionable checklist.
- Do not use any emojis.
`;

export const example = [
  {
    "type": "heading",
    "level": 1,
    "text": "New Hire Onboarding Checklist"
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Employee Details"
  },
  {
    "type": "bullet_list_item",
    "text": "**Name:** Jane Doe"
  },
  {
    "type": "bullet_list_item",
    "text": "**Role:** UX Researcher"
  },
  {
    "type": "bullet_list_item",
    "text": "**Start Date:** November 12, 2025"
  },
  {
    "type": "bullet_list_item",
    "text": "**Manager:** Tom Harris"
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Pre-Arrival (HR & IT)"
  },
  {
    "type": "numbered_list_item",
    "text": "[ ] Send the welcome email with Day 1 instructions."
  },
  {
    "type": "numbered_list_item",
    "text": "[ ] Provision the MacBook Pro and ship it to the remote address."
  },
  {
    "type": "numbered_list_item",
    "text": "[ ] Create the corporate email account and single sign-on (SSO) credentials."
  },
  {
    "type": "numbered_list_item",
    "text": "[ ] Add the employee to the 'Product Design' Slack channels and email lists."
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Day One (Orientation)"
  },
  {
    "type": "numbered_list_item",
    "text": "[ ] Attend the 9:00 AM HR Orientation via Zoom."
  },
  {
    "type": "numbered_list_item",
    "text": "[ ] Complete I-9 verification and direct deposit forms in Workday."
  },
  {
    "type": "numbered_list_item",
    "text": "[ ] 11:00 AM: 1-on-1 welcome meeting with Manager (Tom Harris)."
  },
  {
    "type": "numbered_list_item",
    "text": "[ ] 1:00 PM: Introduction to the assigned team 'Buddy' for informal Q&A."
  },
  {
    "type": "numbered_list_item",
    "text": "[ ] Read the Employee Handbook and sign the digital acknowledgment."
  },
  {
    "type": "heading",
    "level": 2,
    "text": "First Week (Integration)"
  },
  {
    "type": "numbered_list_item",
    "text": "[ ] Complete the Cybersecurity Awareness Training module."
  },
  {
    "type": "numbered_list_item",
    "text": "[ ] Setup local development environment and Figma access."
  },
  {
    "type": "numbered_list_item",
    "text": "[ ] Shadow a senior researcher on one active user interview session."
  },
  {
    "type": "numbered_list_item",
    "text": "[ ] Schedule 15-minute 'meet and greet' calls with key stakeholders."
  },
  {
    "type": "heading",
    "level": 2,
    "text": "First 30 Days (Performance Focus)"
  },
  {
    "type": "numbered_list_item",
    "text": "[ ] Complete the first independent user research report."
  },
  {
    "type": "numbered_list_item",
    "text": "[ ] Present findings to the core product team."
  },
  {
    "type": "numbered_list_item",
    "text": "[ ] Schedule the 30-Day Check-In with Manager to discuss progress and blockers."
  }
];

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
    "heading": "New Hire Onboarding Checklist",
    "level": 1
  },
  {
    "heading": "Employee Details",
    "level": 2,
    "bulletItems": [
      "**Name:** Jane Doe",
      "**Role:** UX Researcher",
      "**Start Date:** November 12, 2025",
      "**Manager:** Tom Harris"
    ]
  },
  {
    "heading": "Pre-Arrival (HR & IT)",
    "level": 2,
    "numberedItems": [
      "1. [ ] Send the welcome email with Day 1 instructions.",
      "2. [ ] Provision the MacBook Pro and ship it to the remote address.",
      "3. [ ] Create the corporate email account and single sign-on (SSO) credentials.",
      "4. [ ] Add the employee to the 'Product Design' Slack channels and email lists."
    ]
  },
  {
    "heading": "Day One (Orientation)",
    "level": 2,
    "numberedItems": [
      "1. [ ] Attend the 9:00 AM HR Orientation via Zoom.",
      "2. [ ] Complete I-9 verification and direct deposit forms in Workday.",
      "3. [ ] 11:00 AM: 1-on-1 welcome meeting with Manager (Tom Harris).",
      "4. [ ] 1:00 PM: Introduction to the assigned team 'Buddy' for informal Q&A.",
      "5. [ ] Read the Employee Handbook and sign the digital acknowledgment."
    ]
  },
  {
    "heading": "First Week (Integration)",
    "level": 2,
    "numberedItems": [
      "1. [ ] Complete the Cybersecurity Awareness Training module.",
      "2. [ ] Setup local development environment and Figma access.",
      "3. [ ] Shadow a senior researcher on one active user interview session.",
      "4. [ ] Schedule 15-minute 'meet and greet' calls with key stakeholders."
    ]
  },
  {
    "heading": "First 30 Days (Performance Focus)",
    "level": 2,
    "numberedItems": [
      "1. [ ] Complete the first independent user research report.",
      "2. [ ] Present findings to the core product team.",
      "3. [ ] Schedule the 30-Day Check-In with Manager to discuss progress and blockers."
    ]
  }
];

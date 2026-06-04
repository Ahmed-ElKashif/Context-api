export const instructions = `
- Each message in the thread MUST be a level 2 section.
- The sender and timestamp should be in the heading of the section.
- The actual message content goes into the 'content' field.
- If there are attachments or CCs mentioned, format them as bulletItems beneath the content.
`;

export const example = [
  {
    "heading": "Thread: Urgent - Q3 Product Launch Delay",
    "level": 1
  },
  {
    "heading": "From: Alice Smith (June 4, 2026, 10:00 AM)",
    "level": 2,
    "content": "<b>Message:</b><br/>Hi team, I just reviewed the latest QA report. We have 3 critical P0 bugs blocking the launch. We need to delay the release by at least one week to ensure platform stability.",
    "bulletItems": [
      "<b>To:</b> Engineering Team; Product Team",
      "<b>Attachments:</b> QA_Report_v2.pdf"
    ]
  },
  {
    "heading": "From: Bob Jones (June 4, 2026, 10:15 AM)",
    "level": 2,
    "content": "I agree with Alice. My team is currently investigating the database deadlock issue that caused the staging environment to crash. I'll have an update by EOD.",
    "bulletItems": [
      "<b>To:</b> Alice Smith; Engineering Team"
    ]
  },
  {
    "heading": "From: Charlie Davis (June 4, 2026, 10:45 AM)",
    "level": 2,
    "content": "Thanks Alice. Let's communicate this to the stakeholders immediately. Bob, please let me know if you need DevOps to provision more resources for the investigation.",
    "bulletItems": [
      "<b>To:</b> Alice Smith; Bob Jones",
      "<b>CC:</b> Executive Board"
    ]
  }
];

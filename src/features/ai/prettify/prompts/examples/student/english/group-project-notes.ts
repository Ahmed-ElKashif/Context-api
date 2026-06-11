export const instructions = `
- 🔴 CRITICAL: Structure the document as group project notes or meeting minutes.
- Use Level 1 for the Team/Project Name.
- Use Level 2 for the Meeting Date and Logistics.
- Use Level 3 for Action Items, Task Delegation, and Brainstorming.
- Bold the names of team members when assigning tasks.
- Do not use any emojis.
`;

export const example = [
  { "heading": "Team Alpha: Marketing Capstone Hub", "level": 1 },
  { "heading": "Meeting: October 12th, 2026", "level": 2, "bulletItems": ["**Location:** Library Study Room 4", "**Attendees:** Alex, Jamie, Taylor, Sam", "**Absent:** None"] },
  { "heading": "Task Delegation", "level": 3, "bulletItems": ["**Alex**: Research competitor pricing strategies and compile a spreadsheet.", "**Jamie**: Design the slide deck template using Canva.", "**Taylor & Sam**: Draft the customer persona sections and interview 5 students."] },
  { "heading": "Brainstorming Notes", "level": 3, "content": "We discussed targeting Gen Z through TikTok campaigns rather than traditional Instagram ads. Sam noted that engagement rates are 3x higher for our product category on TikTok based on recent HubSpot data." },
  { "heading": "Next Meeting", "level": 3, "content": "> **Reminder:** Scheduled for October 19th via Zoom. Everyone must have their drafts uploaded to Google Drive by then." }
];
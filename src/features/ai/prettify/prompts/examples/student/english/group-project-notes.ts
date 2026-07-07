export const instructions = `
- 🔴 CRITICAL: Structure the document as group project notes or meeting minutes.
- Use Level 1 for the Team/Project Name.
- Use Level 2 for the Meeting Date and Logistics.
- Use Level 3 for Action Items, Task Delegation, and Brainstorming.
- Bold the names of team members when assigning tasks.
- Do not use any emojis.
`;

export const example = [
  {
    "type": "heading",
    "level": 1,
    "text": "Team Alpha: Marketing Capstone Hub"
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Meeting: October 12th, 2026"
  },
  {
    "type": "bullet_list_item",
    "text": "**Location:** Library Study Room 4"
  },
  {
    "type": "bullet_list_item",
    "text": "Attendees:** Alex, Jamie, Taylor, Sam"
  },
  {
    "type": "bullet_list_item",
    "text": "Absent:** None"
  },
  {
    "type": "heading",
    "level": 3,
    "text": "Task Delegation"
  },
  {
    "type": "bullet_list_item",
    "text": "**Alex**: Research competitor pricing strategies and compile a spreadsheet."
  },
  {
    "type": "bullet_list_item",
    "text": "**Jamie**: Design the slide deck template using Canva."
  },
  {
    "type": "bullet_list_item",
    "text": "**Taylor & Sam**: Draft the customer persona sections and interview 5 students."
  },
  {
    "type": "heading",
    "level": 3,
    "text": "Brainstorming Notes"
  },
  {
    "type": "paragraph",
    "text": "We discussed targeting Gen Z through TikTok campaigns rather than traditional Instagram ads. Sam noted that engagement rates are 3x higher for our product category on TikTok based on recent HubSpot data."
  },
  {
    "type": "heading",
    "level": 3,
    "text": "Next Meeting"
  },
  {
    "type": "quote",
    "text": "**Reminder:** Scheduled for October 19th via Zoom. Everyone must have their drafts uploaded to Google Drive by then."
  }
];
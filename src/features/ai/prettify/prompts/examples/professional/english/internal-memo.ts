export const instructions = `
- 🔴 CRITICAL: Structure the document as a formal Internal Memorandum.
- Use Level 1 for the main "MEMORANDUM" header.
- Use Level 2 for the Header Block (TO, FROM, DATE, SUBJECT) and format it clearly using bullet points or a table.
- Use Level 2 for the major sections such as Background, Discussion, and Action Required.
- Keep the tone professional, objective, and concise.
- Use \`bulletItems\` for highlighting key points, dates, or outcomes.
- Do not use any emojis.
`;

export const example = [
  {
    "type": "heading",
    "level": 1,
    "text": "INTERNAL MEMORANDUM"
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Memo Details"
  },
  {
    "type": "bullet_list_item",
    "text": "**TO:** All Department Heads"
  },
  {
    "type": "bullet_list_item",
    "text": "FROM:** Sarah Jenkins, Chief Operating Officer"
  },
  {
    "type": "bullet_list_item",
    "text": "DATE:** November 4, 2025"
  },
  {
    "type": "bullet_list_item",
    "text": "**SUBJECT:** Implementation of the New Remote Work Policy"
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Background"
  },
  {
    "type": "paragraph",
    "text": "Following the Q3 employee satisfaction survey and consultation with the executive board, management has decided to update our current telecommuting framework to better support work-life balance.\n\n---"
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Discussion & Key Changes"
  },
  {
    "type": "paragraph",
    "text": "The updated policy provides greater flexibility while ensuring that core business hours and collaborative team meetings are not disrupted. The primary changes are as follows:"
  },
  {
    "type": "bullet_list_item",
    "text": "Employees may now work remotely up to three (3) days per week, up from the previous two-day limit."
  },
  {
    "type": "bullet_list_item",
    "text": "Tuesdays and Thursdays are designated as mandatory 'core in-office days' for all staff to facilitate cross-departmental collaboration."
  },
  {
    "type": "bullet_list_item",
    "text": "Remote work hours must overlap with core business hours (10:00 AM to 3:00 PM EST) to ensure availability for ad-hoc communications."
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Action Required"
  },
  {
    "type": "paragraph",
    "text": "Department heads must review the attached detailed policy document and discuss these changes with their respective teams by next Friday. Please submit any anticipated scheduling conflicts to Human Resources via the internal portal."
  }
];

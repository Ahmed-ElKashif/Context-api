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
    "heading": "INTERNAL MEMORANDUM",
    "level": 1
  },
  {
    "heading": "Memo Details",
    "level": 2,
    "bulletItems": [
      "**TO:** All Department Heads",
      "**FROM:** Sarah Jenkins, Chief Operating Officer",
      "**DATE:** November 4, 2025",
      "**SUBJECT:** Implementation of the New Remote Work Policy"
    ]
  },
  {
    "heading": "Background",
    "level": 2,
    "content": "Following the Q3 employee satisfaction survey and consultation with the executive board, management has decided to update our current telecommuting framework to better support work-life balance.\n\n---"
  },
  {
    "heading": "Discussion & Key Changes",
    "level": 2,
    "content": "The updated policy provides greater flexibility while ensuring that core business hours and collaborative team meetings are not disrupted. The primary changes are as follows:"
  },
  {
    "bulletItems": [
      "Employees may now work remotely up to three (3) days per week, up from the previous two-day limit.",
      "Tuesdays and Thursdays are designated as mandatory 'core in-office days' for all staff to facilitate cross-departmental collaboration.",
      "Remote work hours must overlap with core business hours (10:00 AM to 3:00 PM EST) to ensure availability for ad-hoc communications."
    ]
  },
  {
    "heading": "Action Required",
    "level": 2,
    "content": "Department heads must review the attached detailed policy document and discuss these changes with their respective teams by next Friday. Please submit any anticipated scheduling conflicts to Human Resources via the internal portal."
  }
];

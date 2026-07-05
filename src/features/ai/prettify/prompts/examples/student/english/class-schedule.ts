export const instructions = `
- 🔴 CRITICAL: Structure the document as a student class schedule.
- Use Level 1 for the Semester/Term.
- Use Level 2 for Days of the week.
- Use bulletItems to list classes, bolding the time block.
- Do not use any emojis.
`;

export const example = [
  {
    "type": "heading",
    "level": 1,
    "text": "Fall 2026 Class Schedule"
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Monday / Wednesday"
  },
  {
    "type": "bullet_list_item",
    "text": "**09:00 AM - 10:20 AM**: CS 301 - Data Structures (Room 404)"
  },
  {
    "type": "bullet_list_item",
    "text": "**11:00 AM - 12:20 PM**: ENG 205 - Modern Literature (Hall B)"
  },
  {
    "type": "bullet_list_item",
    "text": "**02:00 PM - 05:00 PM**: BIO 101 Lab (Science Building, Lab 3) _Wednesdays Only_"
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Tuesday / Thursday"
  },
  {
    "type": "bullet_list_item",
    "text": "**10:00 AM - 11:15 AM**: HIST 110 - World History (Room 102)"
  },
  {
    "type": "bullet_list_item",
    "text": "**01:00 PM - 02:15 PM**: MATH 220 - Linear Algebra (Room 305)"
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Important Academic Dates"
  },
  {
    "type": "bullet_list_item",
    "text": "**Sept 30**: Last day to drop without a W."
  },
  {
    "type": "bullet_list_item",
    "text": "**Oct 15 - Oct 20**: Midterms week."
  },
  {
    "type": "bullet_list_item",
    "text": "Dec 10**: Final Exams begin."
  }
];
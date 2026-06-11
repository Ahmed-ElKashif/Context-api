export const instructions = `
- 🔴 CRITICAL: Structure the document as a student class schedule.
- Use Level 1 for the Semester/Term.
- Use Level 2 for Days of the week.
- Use bulletItems to list classes, bolding the time block.
- Do not use any emojis.
`;

export const example = [
  { "heading": "Fall 2026 Class Schedule", "level": 1 },
  { "heading": "Monday / Wednesday", "level": 2, "bulletItems": ["**09:00 AM - 10:20 AM**: CS 301 - Data Structures (Room 404)", "**11:00 AM - 12:20 PM**: ENG 205 - Modern Literature (Hall B)", "**02:00 PM - 05:00 PM**: BIO 101 Lab (Science Building, Lab 3) _Wednesdays Only_"] },
  { "heading": "Tuesday / Thursday", "level": 2, "bulletItems": ["**10:00 AM - 11:15 AM**: HIST 110 - World History (Room 102)", "**01:00 PM - 02:15 PM**: MATH 220 - Linear Algebra (Room 305)"] },
  { "heading": "Important Academic Dates", "level": 2, "bulletItems": ["**Sept 30**: Last day to drop without a W.", "**Oct 15 - Oct 20**: Midterms week.", "**Dec 10**: Final Exams begin."] }
];
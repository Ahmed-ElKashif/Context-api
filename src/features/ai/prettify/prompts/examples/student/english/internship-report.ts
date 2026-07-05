export const instructions = `
- 🔴 CRITICAL: Structure the document as an internship or practicum report.
- Use Level 1 for the Report Title.
- Use Level 2 for Company Overview, Daily Tasks, Skills Acquired, and Reflection.
- Use bulletItems for tasks and bold the primary skill/tool.
- Do not use any emojis.
`;

export const example = [
  {
    "type": "heading",
    "level": 1,
    "text": "Summer Internship Report: Acme Financial Tech"
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Logistics"
  },
  {
    "type": "bullet_list_item",
    "text": "**Supervisor:** Mr. David Chen, Lead Engineer"
  },
  {
    "type": "bullet_list_item",
    "text": "Duration:** June 1 - August 15, 2026"
  },
  {
    "type": "bullet_list_item",
    "text": "**Hours Completed:** 320 hours"
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Company Overview"
  },
  {
    "type": "paragraph",
    "text": "Acme Financial Tech is a mid-sized startup focused on building accessible budgeting and micro-investment tools for college students."
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Daily Tasks and Responsibilities"
  },
  {
    "type": "bullet_list_item",
    "text": "Participated in daily **Agile/Scrum** stand-ups with the frontend team."
  },
  {
    "type": "bullet_list_item",
    "text": "Refactored legacy **React** components to use functional hooks and context API."
  },
  {
    "type": "bullet_list_item",
    "text": "Wrote comprehensive unit tests using **Jest**, increasing overall test coverage by 15%."
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Skills Acquired"
  },
  {
    "type": "paragraph",
    "text": "This internship significantly improved my proficiency in **TypeScript** and collaborative **Git** workflows. Beyond technical skills, I learned how to communicate complex technical blockers effectively to non-technical product managers."
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Reflection"
  },
  {
    "type": "paragraph",
    "text": "Working in a fast-paced startup environment taught me the importance of writing clean, maintainable code over quick hacks. I plan to apply these industry best practices to my senior design project next semester."
  }
];
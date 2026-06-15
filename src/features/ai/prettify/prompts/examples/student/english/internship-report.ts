export const instructions = `
- 🔴 CRITICAL: Structure the document as an internship or practicum report.
- Use Level 1 for the Report Title.
- Use Level 2 for Company Overview, Daily Tasks, Skills Acquired, and Reflection.
- Use bulletItems for tasks and bold the primary skill/tool.
- Do not use any emojis.
`;

export const example = [
  { "heading": "Summer Internship Report: Acme Financial Tech", "level": 1 },
  { "heading": "Logistics", "level": 2, "bulletItems": ["**Supervisor:** Mr. David Chen, Lead Engineer", "**Duration:** June 1 - August 15, 2026", "**Hours Completed:** 320 hours"] },
  { "heading": "Company Overview", "level": 2, "content": "Acme Financial Tech is a mid-sized startup focused on building accessible budgeting and micro-investment tools for college students." },
  { "heading": "Daily Tasks and Responsibilities", "level": 2, "bulletItems": ["Participated in daily **Agile/Scrum** stand-ups with the frontend team.", "Refactored legacy **React** components to use functional hooks and context API.", "Wrote comprehensive unit tests using **Jest**, increasing overall test coverage by 15%."] },
  { "heading": "Skills Acquired", "level": 2, "content": "This internship significantly improved my proficiency in **TypeScript** and collaborative **Git** workflows. Beyond technical skills, I learned how to communicate complex technical blockers effectively to non-technical product managers." },
  { "heading": "Reflection", "level": 2, "content": "Working in a fast-paced startup environment taught me the importance of writing clean, maintainable code over quick hacks. I plan to apply these industry best practices to my senior design project next semester." }
];
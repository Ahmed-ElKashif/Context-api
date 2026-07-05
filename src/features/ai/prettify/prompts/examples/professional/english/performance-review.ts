export const instructions = `
- 🔴 CRITICAL: Structure the document as a formal Performance Review or Employee Appraisal.
- Use Level 1 for the main "Performance Review" header.
- Use Level 2 for sections like Employee Information, Core Competencies, Key Achievements, Areas for Improvement, and Goals.
- Use \`bulletItems\` to list specific achievements or feedback points.
- Ensure the tone remains constructive, objective, and professional.
- Do not use any emojis.
`;

export const example = [
  {
    "type": "heading",
    "level": 1,
    "text": "Annual Performance Review"
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Employee Information"
  },
  {
    "type": "bullet_list_item",
    "text": "Employee Name:** David Chen"
  },
  {
    "type": "bullet_list_item",
    "text": "**Job Title:** Senior Marketing Specialist"
  },
  {
    "type": "bullet_list_item",
    "text": "**Review Period:** January 1, 2025 - December 31, 2025"
  },
  {
    "type": "bullet_list_item",
    "text": "**Manager:** Elena Rodriguez"
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Core Competencies"
  },
  {
    "type": "paragraph",
    "text": "Overall rating for core competencies is 'Exceeds Expectations'. David consistently demonstrates high proficiency in digital campaign management and cross-functional collaboration.\n\n---"
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Key Achievements"
  },
  {
    "type": "bullet_list_item",
    "text": "Spearheaded the Q2 social media campaign, resulting in a 45% increase in brand engagement across all platforms."
  },
  {
    "type": "bullet_list_item",
    "text": "Successfully negotiated new terms with three major advertising vendors, saving the department $12,000 annually."
  },
  {
    "type": "bullet_list_item",
    "text": "Mentored two junior marketing associates, significantly reducing their onboarding time."
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Areas for Improvement"
  },
  {
    "type": "bullet_list_item",
    "text": "While creative output is exceptional, analytical reporting could be more detailed. Expanding proficiency in advanced Google Analytics features would be highly beneficial."
  },
  {
    "type": "bullet_list_item",
    "text": "Occasionally misses internal deadlines for submitting weekly budget updates; improving time-management on administrative tasks is needed."
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Goals for Next Review Period"
  },
  {
    "type": "bullet_list_item",
    "text": "Complete the Advanced Data Analytics certification by Q3 2026."
  },
  {
    "type": "bullet_list_item",
    "text": "Lead the upcoming re-branding initiative for the flagship product line."
  },
  {
    "type": "bullet_list_item",
    "text": "Maintain a 100% on-time submission rate for all internal financial reports."
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Final Comments & Signatures"
  },
  {
    "type": "paragraph",
    "text": "David is a highly valued member of the marketing team, and his contributions have directly impacted our growth this year. \n\n**Manager Signature:** ____________________  **Date:** _________\n**Employee Signature:** ____________________  **Date:** _________"
  }
];

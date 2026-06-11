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
    "heading": "Annual Performance Review",
    "level": 1
  },
  {
    "heading": "Employee Information",
    "level": 2,
    "bulletItems": [
      "**Employee Name:** David Chen",
      "**Job Title:** Senior Marketing Specialist",
      "**Review Period:** January 1, 2025 - December 31, 2025",
      "**Manager:** Elena Rodriguez"
    ]
  },
  {
    "heading": "Core Competencies",
    "level": 2,
    "content": "Overall rating for core competencies is 'Exceeds Expectations'. David consistently demonstrates high proficiency in digital campaign management and cross-functional collaboration.\n\n---"
  },
  {
    "heading": "Key Achievements",
    "level": 2,
    "bulletItems": [
      "Spearheaded the Q2 social media campaign, resulting in a 45% increase in brand engagement across all platforms.",
      "Successfully negotiated new terms with three major advertising vendors, saving the department $12,000 annually.",
      "Mentored two junior marketing associates, significantly reducing their onboarding time."
    ]
  },
  {
    "heading": "Areas for Improvement",
    "level": 2,
    "bulletItems": [
      "While creative output is exceptional, analytical reporting could be more detailed. Expanding proficiency in advanced Google Analytics features would be highly beneficial.",
      "Occasionally misses internal deadlines for submitting weekly budget updates; improving time-management on administrative tasks is needed."
    ]
  },
  {
    "heading": "Goals for Next Review Period",
    "level": 2,
    "bulletItems": [
      "Complete the Advanced Data Analytics certification by Q3 2026.",
      "Lead the upcoming re-branding initiative for the flagship product line.",
      "Maintain a 100% on-time submission rate for all internal financial reports."
    ]
  },
  {
    "heading": "Final Comments & Signatures",
    "level": 2,
    "content": "David is a highly valued member of the marketing team, and his contributions have directly impacted our growth this year. \n\n**Manager Signature:** ____________________  **Date:** _________\n**Employee Signature:** ____________________  **Date:** _________"
  }
];

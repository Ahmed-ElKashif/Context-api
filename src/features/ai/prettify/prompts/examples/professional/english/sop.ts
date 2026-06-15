export const instructions = `
- 🔴 CRITICAL: Structure the document as a formal Standard Operating Procedure (SOP).
- Use Level 1 for the SOP Title.
- Use Level 2 for major sections like Purpose, Scope, Responsibilities, and Procedure.
- Use Level 3 for sub-steps or specific phases within the Procedure.
- Use \`numberedItems\` for the step-by-step instructions to ensure a clear chronological flow.
- Use \`bulletItems\` for lists of required materials, tools, or responsibilities.
- Emphasize warnings or critical notes using bold text.
- Do not use any emojis.
`;

export const example = [
  {
    "heading": "Standard Operating Procedure: Employee Onboarding",
    "level": 1
  },
  {
    "heading": "1. Purpose",
    "level": 2,
    "content": "The purpose of this procedure is to ensure a standardized, efficient, and welcoming onboarding experience for all new hires.\n\n---"
  },
  {
    "heading": "2. Scope",
    "level": 2,
    "content": "This SOP applies to the Human Resources department, IT department, and the hiring manager of the new employee."
  },
  {
    "heading": "3. Responsibilities",
    "level": 2,
    "bulletItems": [
      "**Human Resources:** Coordinate paperwork, benefits enrollment, and orientation scheduling.",
      "**IT Department:** Provision hardware, software licenses, and system access credentials.",
      "**Hiring Manager:** Assign a team buddy and prepare the initial 30-day training plan."
    ]
  },
  {
    "heading": "4. Procedure",
    "level": 2,
    "content": "Follow these steps sequentially upon the candidate accepting the final job offer:"
  },
  {
    "heading": "Phase 1: Pre-Arrival",
    "level": 3,
    "numberedItems": [
      "1. HR sends the welcome email and digital contract via the HRIS portal.",
      "2. IT receives the automated hardware request and provisions the laptop.",
      "3. The Hiring Manager finalizes the first-week agenda and schedules introductory meetings."
    ]
  },
  {
    "heading": "Phase 2: Day One Orientation",
    "level": 3,
    "numberedItems": [
      "1. Conduct building tour and issue the physical security badge.",
      "2. Complete I-9 verification and tax documentation.",
      "3. IT conducts the 30-minute cybersecurity and hardware setup briefing."
    ]
  },
  {
    "heading": "5. Document Control",
    "level": 2,
    "content": "**Last Reviewed:** October 12, 2025\n**Approved By:** Director of Operations"
  }
];

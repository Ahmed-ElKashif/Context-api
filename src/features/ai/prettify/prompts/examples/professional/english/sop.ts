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
    "type": "heading",
    "level": 1,
    "text": "Standard Operating Procedure: Employee Onboarding"
  },
  {
    "type": "heading",
    "level": 2,
    "text": "1. Purpose"
  },
  {
    "type": "paragraph",
    "text": "The purpose of this procedure is to ensure a standardized, efficient, and welcoming onboarding experience for all new hires.\n\n---"
  },
  {
    "type": "heading",
    "level": 2,
    "text": "2. Scope"
  },
  {
    "type": "paragraph",
    "text": "This SOP applies to the Human Resources department, IT department, and the hiring manager of the new employee."
  },
  {
    "type": "heading",
    "level": 2,
    "text": "3. Responsibilities"
  },
  {
    "type": "bullet_list_item",
    "text": "**Human Resources:** Coordinate paperwork, benefits enrollment, and orientation scheduling."
  },
  {
    "type": "bullet_list_item",
    "text": "**IT Department:** Provision hardware, software licenses, and system access credentials."
  },
  {
    "type": "bullet_list_item",
    "text": "**Hiring Manager:** Assign a team buddy and prepare the initial 30-day training plan."
  },
  {
    "type": "heading",
    "level": 2,
    "text": "4. Procedure"
  },
  {
    "type": "paragraph",
    "text": "Follow these steps sequentially upon the candidate accepting the final job offer:"
  },
  {
    "type": "heading",
    "level": 3,
    "text": "Phase 1: Pre-Arrival"
  },
  {
    "type": "numbered_list_item",
    "text": "HR sends the welcome email and digital contract via the HRIS portal."
  },
  {
    "type": "numbered_list_item",
    "text": "IT receives the automated hardware request and provisions the laptop."
  },
  {
    "type": "numbered_list_item",
    "text": "The Hiring Manager finalizes the first-week agenda and schedules introductory meetings."
  },
  {
    "type": "heading",
    "level": 3,
    "text": "Phase 2: Day One Orientation"
  },
  {
    "type": "numbered_list_item",
    "text": "Conduct building tour and issue the physical security badge."
  },
  {
    "type": "numbered_list_item",
    "text": "Complete I-9 verification and tax documentation."
  },
  {
    "type": "numbered_list_item",
    "text": "IT conducts the 30-minute cybersecurity and hardware setup briefing."
  },
  {
    "type": "heading",
    "level": 2,
    "text": "5. Document Control"
  },
  {
    "type": "paragraph",
    "text": "**Last Reviewed:** October 12, 2025\n**Approved By:** Director of Operations"
  }
];

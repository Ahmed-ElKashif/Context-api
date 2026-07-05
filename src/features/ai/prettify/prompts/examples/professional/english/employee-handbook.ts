export const instructions = `
- 🔴 CRITICAL: Structure the document as an excerpt from a formal Employee Handbook or Company Policy.
- Use Level 1 for the main Title (e.g., "Company Policy: [Topic]").
- Use Level 2 for sections like Policy Overview, Guidelines, Reporting Procedures, and Disciplinary Actions.
- Use \`bulletItems\` to list specific rules, exceptions, or acceptable behaviors.
- Maintain an authoritative yet supportive corporate tone.
- Do not use any emojis.
`;

export const example = [
  {
    "type": "heading",
    "level": 1,
    "text": "Company Policy: Paid Time Off (PTO)"
  },
  {
    "type": "heading",
    "level": 2,
    "text": "1. Policy Overview"
  },
  {
    "type": "paragraph",
    "text": "Nexus Solutions believes that employees must have adequate time away from work to rest, recuperate, and attend to personal matters. This policy outlines the accrual, request, and usage guidelines for Paid Time Off (PTO).\n\n---"
  },
  {
    "type": "heading",
    "level": 2,
    "text": "2. Accrual Rates"
  },
  {
    "type": "paragraph",
    "text": "Full-time exempt and non-exempt employees accrue PTO based on their tenure with the company:"
  },
  {
    "type": "bullet_list_item",
    "text": "**0 - 2 Years:** 15 Days (120 hours) per calendar year."
  },
  {
    "type": "bullet_list_item",
    "text": "**3 - 5 Years:** 20 Days (160 hours) per calendar year."
  },
  {
    "type": "bullet_list_item",
    "text": "**5+ Years:** 25 Days (200 hours) per calendar year."
  },
  {
    "type": "heading",
    "level": 2,
    "text": "3. Requesting PTO"
  },
  {
    "type": "numbered_list_item",
    "text": "Employees must submit PTO requests via the internal HR portal at least two (2) weeks in advance for time off exceeding three consecutive days."
  },
  {
    "type": "numbered_list_item",
    "text": "Managers have three (3) business days to review and approve or deny the request."
  },
  {
    "type": "numbered_list_item",
    "text": "In the event of an unforeseen emergency or illness, employees must notify their direct supervisor within two hours of their scheduled shift."
  },
  {
    "type": "heading",
    "level": 2,
    "text": "4. Carry-Over and Payouts"
  },
  {
    "type": "bullet_list_item",
    "text": "Amaximum of 5 days (40 hours) may be carried over into the next calendar year."
  },
  {
    "type": "bullet_list_item",
    "text": "Any unused PTO exceeding the 5-day carry-over limit will be forfeited on December 31st."
  },
  {
    "type": "bullet_list_item",
    "text": "Upon voluntary resignation with standard two-week notice, accrued but unused PTO will be paid out on the final paycheck."
  },
  {
    "type": "heading",
    "level": 2,
    "text": "5. Policy Adherence"
  },
  {
    "type": "paragraph",
    "text": "Failure to adhere to the reporting procedures for unplanned absences may result in the time off being treated as unpaid and could lead to disciplinary action, up to and including termination."
  }
];

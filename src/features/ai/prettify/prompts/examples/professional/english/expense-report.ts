export const instructions = `
- 🔴 CRITICAL: Structure the document as a formal Expense Report.
- Use Level 1 for the main "Expense Report" header.
- Use Level 2 for the Employee Details and Approval Status.
- Use a Markdown table for the Itemized Expenses to clearly display dates, categories, descriptions, and amounts.
- Use Level 3 for the Total Reimbursement summary.
- Ensure all financial figures and currency symbols are accurately preserved.
- Do not use any emojis.
`;

export const example = [
  {
    "heading": "Expense Report",
    "level": 1
  },
  {
    "heading": "Employee Details",
    "level": 2,
    "bulletItems": [
      "**Name:** Marcus Vance",
      "**Department:** Enterprise Sales",
      "**Report Period:** October 1, 2025 - October 15, 2025",
      "**Purpose:** Q4 Client Acquisition Trip - London"
    ]
  },
  {
    "heading": "Itemized Expenses",
    "level": 2,
    "content": "| Date | Category | Description | Amount |\n| --- | --- | --- | --- |\n| Oct 2, 2025 | Airfare | Delta Airlines Roundtrip (JFK - LHR) | $1,250.00 |\n| Oct 2, 2025 | Lodging | Marriott Marquis (3 nights) | $850.00 |\n| Oct 3, 2025 | Meals | Client Dinner at The Shard (3 attendees) | $420.50 |\n| Oct 4, 2025 | Transport | Heathrow Express Train | $45.00 |\n| Oct 5, 2025 | Meals | Airport Lunch | $28.75 |"
  },
  {
    "heading": "Reimbursement Summary",
    "level": 3,
    "bulletItems": [
      "**Total Expenses Incurred:** $2,594.25",
      "**Less Company Card Charges:** -$1,250.00",
      "**Net Amount Due to Employee:** $1,344.25"
    ]
  },
  {
    "heading": "Approval Status",
    "level": 2,
    "content": "**Manager Approval:** Pending\n**Finance Processing:** Not Started"
  }
];

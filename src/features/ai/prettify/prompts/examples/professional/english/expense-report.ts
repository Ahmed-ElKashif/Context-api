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
    "type": "heading",
    "level": 1,
    "text": "Expense Report"
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Employee Details"
  },
  {
    "type": "bullet_list_item",
    "text": "**Name:** Marcus Vance"
  },
  {
    "type": "bullet_list_item",
    "text": "Department:** Enterprise Sales"
  },
  {
    "type": "bullet_list_item",
    "text": "**Report Period:** October 1, 2025 - October 15, 2025"
  },
  {
    "type": "bullet_list_item",
    "text": "**Purpose:** Q4 Client Acquisition Trip - London"
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Itemized Expenses"
  },
  {
    "type": "table",
    "headers": [
      "Date",
      "Category",
      "Description",
      "Amount"
    ],
    "rows": [
      [
        "Oct 2, 2025",
        "Airfare",
        "Delta Airlines Roundtrip (JFK - LHR)",
        "$1,250.00"
      ],
      [
        "Oct 2, 2025",
        "Lodging",
        "Marriott Marquis (3 nights)",
        "$850.00"
      ],
      [
        "Oct 3, 2025",
        "Meals",
        "Client Dinner at The Shard (3 attendees)",
        "$420.50"
      ],
      [
        "Oct 4, 2025",
        "Transport",
        "Heathrow Express Train",
        "$45.00"
      ],
      [
        "Oct 5, 2025",
        "Meals",
        "Airport Lunch",
        "$28.75"
      ]
    ]
  },
  {
    "type": "heading",
    "level": 3,
    "text": "Reimbursement Summary"
  },
  {
    "type": "bullet_list_item",
    "text": "**Total Expenses Incurred:** $2,594.25"
  },
  {
    "type": "bullet_list_item",
    "text": "**Less Company Card Charges:** -$1,250.00"
  },
  {
    "type": "bullet_list_item",
    "text": "**Net Amount Due to Employee:** $1,344.25"
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Approval Status"
  },
  {
    "type": "paragraph",
    "text": "**Manager Approval:** Pending\n**Finance Processing:** Not Started"
  }
];

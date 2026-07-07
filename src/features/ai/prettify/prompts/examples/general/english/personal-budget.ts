export const instructions = `
- 🔴 CRITICAL: Structure the document as a Personal Budget or Household Finance tracker.
- Use Level 1 for the main Title (e.g., "Monthly Budget: October 2026").
- Use Level 2 for categories like "Income", "Fixed Expenses", "Variable Expenses", and "Savings Goals".
- Use Markdown tables for listing expenses/income with their respective amounts.
- Emphasize total amounts and net balance using **bold** markdown.
- Do not use any emojis.
`;

export const example = [
  {
    "type": "heading",
    "level": 1,
    "text": "Monthly Budget: October 2026"
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Income"
  },
  {
    "type": "table",
    "headers": [
      "Source",
      "Amount"
    ],
    "rows": [
      [
        "Primary Salary (Net)",
        "$4,500.00"
      ],
      [
        "Side Hustle (Freelance)",
        "$350.00"
      ],
      [
        "**Total Income**",
        "**$4,850.00**"
      ]
    ]
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Fixed Expenses"
  },
  {
    "type": "table",
    "headers": [
      "Item",
      "Amount"
    ],
    "rows": [
      [
        "Rent (Includes Water/Trash)",
        "$1,800.00"
      ],
      [
        "Car Payment",
        "$350.00"
      ],
      [
        "Car Insurance",
        "$120.00"
      ],
      [
        "Internet",
        "$80.00"
      ],
      [
        "**Total Fixed**",
        "**$2,350.00**"
      ]
    ]
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Variable Expenses (Estimated)"
  },
  {
    "type": "table",
    "headers": [
      "Item",
      "Amount"
    ],
    "rows": [
      [
        "Groceries",
        "$400.00"
      ],
      [
        "Dining Out / Entertainment",
        "$250.00"
      ],
      [
        "Gas / Transportation",
        "$150.00"
      ],
      [
        "Miscellaneous / Shopping",
        "$200.00"
      ],
      [
        "**Total Variable**",
        "**$1,000.00**"
      ]
    ]
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Savings Goals"
  },
  {
    "type": "bullet_list_item",
    "text": "Emergency Fund:** $500.00"
  },
  {
    "type": "bullet_list_item",
    "text": "**Vacation Fund:** $200.00"
  },
  {
    "type": "bullet_list_item",
    "text": "**Roth IRA Contribution:** $500.00"
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Summary"
  },
  {
    "type": "quote",
    "text": "**Net Balance (Income - Expenses - Savings): $300.00**\n\nThe remaining $300.00 will be rolled over into next month's grocery budget to cover upcoming holiday hosting."
  }
];

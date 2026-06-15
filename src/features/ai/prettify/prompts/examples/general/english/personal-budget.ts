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
    "heading": "Monthly Budget: October 2026",
    "level": 1
  },
  {
    "heading": "Income",
    "level": 2,
    "content": "| Source | Amount |\n| --- | --- |\n| Primary Salary (Net) | $4,500.00 |\n| Side Hustle (Freelance) | $350.00 |\n| **Total Income** | **$4,850.00** |"
  },
  {
    "heading": "Fixed Expenses",
    "level": 2,
    "content": "| Item | Amount |\n| --- | --- |\n| Rent (Includes Water/Trash) | $1,800.00 |\n| Car Payment | $350.00 |\n| Car Insurance | $120.00 |\n| Internet | $80.00 |\n| **Total Fixed** | **$2,350.00** |"
  },
  {
    "heading": "Variable Expenses (Estimated)",
    "level": 2,
    "content": "| Item | Amount |\n| --- | --- |\n| Groceries | $400.00 |\n| Dining Out / Entertainment | $250.00 |\n| Gas / Transportation | $150.00 |\n| Miscellaneous / Shopping | $200.00 |\n| **Total Variable** | **$1,000.00** |"
  },
  {
    "heading": "Savings Goals",
    "level": 2,
    "bulletItems": [
      "**Emergency Fund:** $500.00",
      "**Vacation Fund:** $200.00",
      "**Roth IRA Contribution:** $500.00"
    ]
  },
  {
    "heading": "Summary",
    "level": 2,
    "content": "> **Net Balance (Income - Expenses - Savings): $300.00**\n\nThe remaining $300.00 will be rolled over into next month's grocery budget to cover upcoming holiday hosting."
  }
];

export const instructions = `
- Financial statements should be structured with clear headings.
- Use Level 3 sections for distinct categories (e.g., Revenue, Operating Expenses).
- Use bulletItems to list individual line items, bolding the account name and keeping the value aligned.
- Important totals (like Net Income or Gross Profit) should be emphasized.
`;

export const example = [
  {
    "heading": "Q3 Financial Statement",
    "level": 1
  },
  {
    "heading": "Income Statement",
    "level": 2
  },
  {
    "heading": "Revenue",
    "level": 3,
    "bulletItems": [
      "<b>Software Sales:</b> $150,000",
      "<b>Consulting Services:</b> $45,000",
      "<b>Total Revenue:</b> $195,000"
    ]
  },
  {
    "heading": "Operating Expenses",
    "level": 3,
    "bulletItems": [
      "<b>Marketing & Advertising:</b> $30,000",
      "<b>Research & Development:</b> $50,000",
      "<b>General & Administrative:</b> $20,000",
      "<b>Total Operating Expenses:</b> $100,000"
    ]
  },
  {
    "heading": "Profitability",
    "level": 2,
    "bulletItems": [
      "<b>Gross Profit:</b> $195,000",
      "<b>Net Income:</b> $95,000"
    ],
    "content": "<i>Note: Net income increased by 15% quarter-over-quarter.</i>"
  },
  {
    "heading": "Cash Flow Summary",
    "level": 2,
    "bulletItems": [
      "<b>Cash from Operations:</b> $110,000",
      "<b>Cash from Investing:</b> -$20,000",
      "<b>Net Increase in Cash:</b> $90,000"
    ]
  }
];

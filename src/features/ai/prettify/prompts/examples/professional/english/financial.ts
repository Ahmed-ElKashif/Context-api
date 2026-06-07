export const instructions = `
- Financial statements should be structured with clear headings.
- Use Level 3 sections for distinct categories (e.g., Revenue, Operating Expenses).
- Use Markdown tables for numerical financial data to ensure perfect alignment.
- Important totals (like Net Income or Gross Profit) should be emphasized using **bold** markdown.
- Do not use any emojis.
`;

export const example = [
  {
    "heading": "Q3 Financial Statement",
    "level": 1
  },
  {
    "heading": "Income Statement",
    "level": 2,
    "content": "---\n"
  },
  {
    "heading": "Revenue",
    "level": 3,
    "content": "| Source | Amount |\n| --- | --- |\n| Software Sales | $150,000 |\n| Consulting Services | $45,000 |\n| **Total Revenue** | **$195,000** |"
  },
  {
    "heading": "Operating Expenses",
    "level": 3,
    "content": "| Category | Amount |\n| --- | --- |\n| Marketing & Advertising | $30,000 |\n| Research & Development | $50,000 |\n| General & Administrative | $20,000 |\n| **Total Operating Expenses** | **$100,000** |"
  },
  {
    "heading": "Profitability",
    "level": 2,
    "content": "> *Note: Net income increased by 15% quarter-over-quarter.*\n\n| Metric | Amount |\n| --- | --- |\n| **Gross Profit** | **$195,000** |\n| **Net Income** | **$95,000** |"
  },
  {
    "heading": "Cash Flow Summary",
    "level": 2,
    "content": "| Item | Amount |\n| --- | --- |\n| Cash from Operations | $110,000 |\n| Cash from Investing | -$20,000 |\n| **Net Increase in Cash** | **$90,000** |"
  }
];


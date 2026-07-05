export const instructions = `
- Financial statements should be structured with clear headings.
- Use Level 3 sections for distinct categories (e.g., Revenue, Operating Expenses).
- Use Markdown tables for numerical financial data to ensure perfect alignment.
- Important totals (like Net Income or Gross Profit) should be emphasized using **bold** markdown.
- Do not use any emojis.
`;

export const example = [
  {
    "type": "heading",
    "level": 1,
    "text": "Q3 Financial Statement"
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Income Statement"
  },
  {
    "type": "paragraph",
    "text": "---"
  },
  {
    "type": "heading",
    "level": 3,
    "text": "Revenue"
  },
  {
    "type": "table",
    "headers": [
      "Source",
      "Amount"
    ],
    "rows": [
      [
        "Software Sales",
        "$150,000"
      ],
      [
        "Consulting Services",
        "$45,000"
      ],
      [
        "**Total Revenue**",
        "**$195,000**"
      ]
    ]
  },
  {
    "type": "heading",
    "level": 3,
    "text": "Operating Expenses"
  },
  {
    "type": "table",
    "headers": [
      "Category",
      "Amount"
    ],
    "rows": [
      [
        "Marketing & Advertising",
        "$30,000"
      ],
      [
        "Research & Development",
        "$50,000"
      ],
      [
        "General & Administrative",
        "$20,000"
      ],
      [
        "**Total Operating Expenses**",
        "**$100,000**"
      ]
    ]
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Profitability"
  },
  {
    "type": "quote",
    "text": "*Note: Net income increased by 15% quarter-over-quarter.*\n\n| Metric | Amount |\n| --- | --- |\n| **Gross Profit** | **$195,000** |\n| **Net Income** | **$95,000** |"
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Cash Flow Summary"
  },
  {
    "type": "table",
    "headers": [
      "Item",
      "Amount"
    ],
    "rows": [
      [
        "Cash from Operations",
        "$110,000"
      ],
      [
        "Cash from Investing",
        "-$20,000"
      ],
      [
        "**Net Increase in Cash**",
        "**$90,000**"
      ]
    ]
  }
];


export const instructions = `
- Invoice details (Date, Billed To) MUST be bulletItems using **bold**.
- Line items MUST be formatted as a single Markdown table within a Level 2 "Line Items" section to ensure perfect alignment of prices.
- Invoice totals must also be a Markdown table.
- Do not use any emojis.
`;

export const example = [
  {
    "type": "heading",
    "level": 1,
    "text": "INVOICE #INV-2026-001"
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Billing Details"
  },
  {
    "type": "bullet_list_item",
    "text": "Date of Issue:** June 4, 2026"
  },
  {
    "type": "bullet_list_item",
    "text": "Due Date:** July 4, 2026"
  },
  {
    "type": "bullet_list_item",
    "text": "Billed To:** John Smith, 123 Main St, New York, NY"
  },
  {
    "type": "bullet_list_item",
    "text": "From:** Acme Web Studio, 456 Tech Park, CA"
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Line Items"
  },
  {
    "type": "table",
    "headers": [
      "Description",
      "Details",
      "Amount"
    ],
    "rows": [
      [
        "1. Web Design Services",
        "Complete redesign of the corporate landing page including mobile responsiveness.",
        "$1,000.00"
      ],
      [
        "2. Server Setup",
        "Provisioning AWS infrastructure and CI/CD pipelines.",
        "$500.00"
      ],
      [
        "3. Maintenance Retainer",
        "Monthly retainer for security updates (June).",
        "$200.00"
      ]
    ]
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Invoice Totals"
  },
  {
    "type": "table",
    "headers": [
      "Totals",
      "Amount"
    ],
    "rows": [
      [
        "Subtotal",
        "$1,700.00"
      ],
      [
        "Tax (8%)",
        "$136.00"
      ],
      [
        "**Total Due**",
        "**$1,836.00**"
      ]
    ]
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Payment Instructions"
  },
  {
    "type": "quote",
    "text": "**Note:** Please remit payment via bank transfer to account #123456789 (Routing: 987654321). Thank you for your business!"
  }
];


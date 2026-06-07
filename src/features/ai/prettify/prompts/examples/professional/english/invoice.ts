export const instructions = `
- Invoice details (Date, Billed To) MUST be bulletItems using **bold**.
- Line items MUST be formatted as a single Markdown table within a Level 2 "Line Items" section to ensure perfect alignment of prices.
- Invoice totals must also be a Markdown table.
- Do not use any emojis.
`;

export const example = [
  {
    "heading": "INVOICE #INV-2026-001",
    "level": 1
  },
  {
    "heading": "Billing Details",
    "level": 2,
    "bulletItems": [
      "**Date of Issue:** June 4, 2026",
      "**Due Date:** July 4, 2026",
      "**Billed To:** John Smith, 123 Main St, New York, NY",
      "**From:** Acme Web Studio, 456 Tech Park, CA"
    ]
  },
  {
    "heading": "Line Items",
    "level": 2,
    "content": "| Description | Details | Amount |\n| --- | --- | --- |\n| 1. Web Design Services | Complete redesign of the corporate landing page including mobile responsiveness. | $1,000.00 |\n| 2. Server Setup | Provisioning AWS infrastructure and CI/CD pipelines. | $500.00 |\n| 3. Maintenance Retainer | Monthly retainer for security updates (June). | $200.00 |"
  },
  {
    "heading": "Invoice Totals",
    "level": 2,
    "content": "| Totals | Amount |\n| --- | --- |\n| Subtotal | $1,700.00 |\n| Tax (8%) | $136.00 |\n| **Total Due** | **$1,836.00** |"
  },
  {
    "heading": "Payment Instructions",
    "level": 2,
    "content": "> **Note:** Please remit payment via bank transfer to account #123456789 (Routing: 987654321). Thank you for your business!"
  }
];


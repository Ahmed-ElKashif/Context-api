export const instructions = `
- Line items MUST be separate level 3 sections with the description and price clearly formatted in the content.
- Invoice details (Date, Billed To, Totals) MUST be bulletItems.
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
      "<b>Date of Issue:</b> June 4, 2026",
      "<b>Due Date:</b> July 4, 2026",
      "<b>Billed To:</b> John Smith, 123 Main St, New York, NY",
      "<b>From:</b> Acme Web Studio, 456 Tech Park, CA"
    ]
  },
  {
    "heading": "Line Items",
    "level": 2
  },
  {
    "heading": "1. Web Design Services",
    "level": 3,
    "content": "Complete redesign of the corporate landing page including mobile responsiveness. | <b>$1,000.00</b>"
  },
  {
    "heading": "2. Server Setup",
    "level": 3,
    "content": "Provisioning AWS infrastructure and CI/CD pipelines. | <b>$500.00</b>"
  },
  {
    "heading": "3. Maintenance Retainer",
    "level": 3,
    "content": "Monthly retainer for security updates (June). | <b>$200.00</b>"
  },
  {
    "heading": "Invoice Totals",
    "level": 2,
    "bulletItems": [
      "<b>Subtotal:</b> $1,700.00",
      "<b>Tax (8%):</b> $136.00",
      "<b>Total Due:</b> $1,836.00"
    ]
  },
  {
    "heading": "Payment Instructions",
    "level": 2,
    "content": "Please remit payment via bank transfer to account #123456789 (Routing: 987654321). Thank you for your business!"
  }
];

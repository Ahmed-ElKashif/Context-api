export const instructions = `
- 🔴 CRITICAL: Structure the document as a Residential Lease or Rental Agreement outline.
- Use Level 1 for the Document Title and Property Address.
- Use Level 2 for clauses such as "Parties Involved", "Term of Lease", "Rent & Deposits", and "Rules & Regulations".
- Use \`bulletItems\` to list specific utility responsibilities or house rules clearly.
- Keep the tone formal and binding.
- Do not use any emojis.
`;

export const example = [
  {
    "heading": "Residential Lease Agreement: 742 Evergreen Terrace",
    "level": 1
  },
  {
    "heading": "Parties Involved",
    "level": 2,
    "content": "This Lease Agreement is entered into on **October 1, 2026**, between **Acme Property Management** (hereinafter referred to as the \"Landlord\") and **John & Jane Smith** (hereinafter referred to as the \"Tenant(s)\").\n\n---"
  },
  {
    "heading": "1. Term of Lease",
    "level": 2,
    "content": "The lease term shall commence on **November 1, 2026**, and terminate on **October 31, 2027**. Upon expiration, the lease will convert to a month-to-month tenancy unless a renewal agreement is signed."
  },
  {
    "heading": "2. Rent & Deposits",
    "level": 2,
    "bulletItems": [
      "**Monthly Rent:** $2,400.00, due on the 1st of each month.",
      "**Security Deposit:** $2,400.00, held in an interest-bearing escrow account.",
      "**Pet Deposit:** $500.00 (Non-refundable)."
    ]
  },
  {
    "heading": "3. Utilities & Services",
    "level": 2,
    "content": "Responsibilities for utilities are divided as follows:"
  },
  {
    "bulletItems": [
      "**Landlord Pays:** Water, Trash Collection, and Exterior Landscaping.",
      "**Tenant Pays:** Electricity, Gas, and Internet/Cable."
    ]
  },
  {
    "heading": "4. Rules & Regulations",
    "level": 2,
    "numberedItems": [
      "1. No smoking of any kind is permitted inside the premises.",
      "2. Only the individuals listed on this agreement may occupy the property.",
      "3. Tenants are responsible for replacing HVAC air filters every 90 days."
    ]
  },
  {
    "heading": "Signatures",
    "level": 2,
    "content": "By signing below, all parties agree to the terms outlined in this document.\n\n**Landlord Signature:** ____________________  **Date:** _________\n**Tenant Signature:** ____________________  **Date:** _________"
  }
];

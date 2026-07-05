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
    "type": "heading",
    "level": 1,
    "text": "Residential Lease Agreement: 742 Evergreen Terrace"
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Parties Involved"
  },
  {
    "type": "paragraph",
    "text": "This Lease Agreement is entered into on **October 1, 2026**, between **Acme Property Management** (hereinafter referred to as the \"Landlord\") and **John & Jane Smith** (hereinafter referred to as the \"Tenant(s)\").\n\n---"
  },
  {
    "type": "heading",
    "level": 2,
    "text": "1. Term of Lease"
  },
  {
    "type": "paragraph",
    "text": "The lease term shall commence on **November 1, 2026**, and terminate on **October 31, 2027**. Upon expiration, the lease will convert to a month-to-month tenancy unless a renewal agreement is signed."
  },
  {
    "type": "heading",
    "level": 2,
    "text": "2. Rent & Deposits"
  },
  {
    "type": "bullet_list_item",
    "text": "**Monthly Rent:** $2,400.00, due on the 1st of each month."
  },
  {
    "type": "bullet_list_item",
    "text": "**Security Deposit:** $2,400.00, held in an interest-bearing escrow account."
  },
  {
    "type": "bullet_list_item",
    "text": "**Pet Deposit:** $500.00 (Non-refundable)."
  },
  {
    "type": "heading",
    "level": 2,
    "text": "3. Utilities & Services"
  },
  {
    "type": "paragraph",
    "text": "Responsibilities for utilities are divided as follows:"
  },
  {
    "type": "bullet_list_item",
    "text": "**Landlord Pays:** Water, Trash Collection, and Exterior Landscaping."
  },
  {
    "type": "bullet_list_item",
    "text": "**Tenant Pays:** Electricity, Gas, and Internet/Cable."
  },
  {
    "type": "heading",
    "level": 2,
    "text": "4. Rules & Regulations"
  },
  {
    "type": "numbered_list_item",
    "text": "No smoking of any kind is permitted inside the premises."
  },
  {
    "type": "numbered_list_item",
    "text": "Only the individuals listed on this agreement may occupy the property."
  },
  {
    "type": "numbered_list_item",
    "text": "Tenants are responsible for replacing HVAC air filters every 90 days."
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Signatures"
  },
  {
    "type": "paragraph",
    "text": "By signing below, all parties agree to the terms outlined in this document.\n\n**Landlord Signature:** ____________________  **Date:** _________\n**Tenant Signature:** ____________________  **Date:** _________"
  }
];

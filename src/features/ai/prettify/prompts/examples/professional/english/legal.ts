export const instructions = `
- Each clause or article MUST be its own section with the clause number as the heading.
- Definitions of terms should be \`bulletItems\`.
- Parties involved should be listed cleanly in the introduction using **bold** for names and *italics* for roles.
- Formatting must look extremely formal and professional.
- Do not use any emojis.
`;

export const example = [
  {
    "heading": "NON-DISCLOSURE AGREEMENT (NDA)",
    "level": 1
  },
  {
    "heading": "Parties",
    "level": 2,
    "content": "This agreement is entered into on **June 4, 2026**, by and between **Acme Corp**, a Delaware corporation (the *'Disclosing Party'*), and **Jane Doe**, an individual residing in California (the *'Receiving Party'*).\n\n---"
  },
  {
    "heading": "Article 1: Definitions",
    "level": 2
  },
  {
    "heading": "1.1 Confidential Information",
    "level": 3,
    "content": "Means all non-public information disclosed by one party to the other, whether orally or in writing, that is designated as **confidential** or that reasonably should be understood to be confidential given the nature of the information."
  },
  {
    "heading": "Article 2: Obligations",
    "level": 2,
    "content": "---\n"
  },
  {
    "heading": "2.1 Non-Use and Non-Disclosure",
    "level": 3,
    "content": "The Receiving Party agrees **not to use** any Confidential Information for any purpose except to evaluate a potential business relationship between the parties."
  },
  {
    "heading": "2.2 Protection Standard",
    "level": 3,
    "content": "The Receiving Party agrees to take all **reasonable measures** to protect the secrecy of and avoid disclosure and unauthorized use of the Confidential Information."
  },
  {
    "heading": "Article 3: Term and Termination",
    "level": 2,
    "content": "---\n"
  },
  {
    "heading": "3.1 Duration",
    "level": 3,
    "content": "This Agreement shall remain in effect for a period of **two (2) years** from the date of the last disclosure of Confidential Information."
  },
  {
    "heading": "Signatures",
    "level": 2,
    "content": "---\n",
    "bulletItems": [
      "**For Acme Corp:** ____________________ (Date: _________)",
      "**For Jane Doe:** ____________________ (Date: _________)"
    ]
  }
];


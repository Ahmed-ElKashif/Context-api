export const instructions = `
- Each clause or article MUST be its own section with the clause number as the heading.
- Definitions of terms should be bulletItems.
- Parties involved should be listed cleanly in the introduction.
- Formatting must look extremely formal and professional.
`;

export const example = [
  {
    "heading": "NON-DISCLOSURE AGREEMENT (NDA)",
    "level": 1
  },
  {
    "heading": "Parties",
    "level": 2,
    "content": "This agreement is entered into on <b>June 4, 2026</b>, by and between <b>Acme Corp</b>, a Delaware corporation (the <i>'Disclosing Party'</i>), and <b>Jane Doe</b>, an individual residing in California (the <i>'Receiving Party'</i>)."
  },
  {
    "heading": "Article 1: Definitions",
    "level": 2
  },
  {
    "heading": "1.1 Confidential Information",
    "level": 3,
    "content": "Means all non-public information disclosed by one party to the other, whether orally or in writing, that is designated as <b>confidential</b> or that reasonably should be understood to be confidential given the nature of the information."
  },
  {
    "heading": "Article 2: Obligations",
    "level": 2
  },
  {
    "heading": "2.1 Non-Use and Non-Disclosure",
    "level": 3,
    "content": "The Receiving Party agrees <b>not to use</b> any Confidential Information for any purpose except to evaluate a potential business relationship between the parties."
  },
  {
    "heading": "2.2 Protection Standard",
    "level": 3,
    "content": "The Receiving Party agrees to take all <b>reasonable measures</b> to protect the secrecy of and avoid disclosure and unauthorized use of the Confidential Information."
  },
  {
    "heading": "Article 3: Term and Termination",
    "level": 2
  },
  {
    "heading": "3.1 Duration",
    "level": 3,
    "content": "This Agreement shall remain in effect for a period of <b>two (2) years</b> from the date of the last disclosure of Confidential Information."
  },
  {
    "heading": "Signatures",
    "level": 2,
    "bulletItems": [
      "<b>For Acme Corp:</b> ____________________ (Date: _________)",
      "<b>For Jane Doe:</b> ____________________ (Date: _________)"
    ]
  }
];

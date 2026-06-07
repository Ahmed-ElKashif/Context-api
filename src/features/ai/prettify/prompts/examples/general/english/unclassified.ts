export const instructions = `
- For generic or unclassified documents, try to identify logical groupings and apply standard headings.
- Break up large walls of text into paragraphs separated by newlines, or use level 2/level 3 headings if implicit topics shift.
- Ensure no data is lost even if the structure is hard to determine.
- Do not use any emojis.
`;

export const example = [
  {
    "heading": "Extracted Document Content",
    "level": 1
  },
  {
    "heading": "Overview",
    "level": 2,
    "content": "*This document contains raw text that does not clearly fit into a specific structural archetype. However, the AI has intelligently grouped related sentences into cohesive sections to improve readability and visual flow.*"
  },
  {
    "heading": "Key Points Detected",
    "level": 2,
    "bulletItems": [
      "**Preserved Wording:** The extraction engine preserved all original wording and data.",
      "**Intelligent Lists:** The AI detected a list of items and structured them accordingly.",
      "**Readable Chunks:** Large, unbroken paragraphs were separated for easier reading."
    ]
  },
  {
    "heading": "Additional Details",
    "level": 2,
    "content": "If the original text suddenly shifted topics, a **new Level 2 heading** was generated to signify the change in context. If there were sub-points, they were converted to **Level 3 headings**.\n\n> **Note:** This structure is generated dynamically based on the text's flow."
  }
];


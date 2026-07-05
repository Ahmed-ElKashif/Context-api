export const instructions = `
- For generic or unclassified documents, try to identify logical groupings and apply standard headings.
- Break up large walls of text into paragraphs separated by newlines, or use level 2/level 3 headings if implicit topics shift.
- Ensure no data is lost even if the structure is hard to determine.
- Do not use any emojis.
`;

export const example = [
  {
    "type": "heading",
    "level": 1,
    "text": "Extracted Document Content"
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Overview"
  },
  {
    "type": "paragraph",
    "text": "*This document contains raw text that does not clearly fit into a specific structural archetype. However, the AI has intelligently grouped related sentences into cohesive sections to improve readability and visual flow.*"
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Key Points Detected"
  },
  {
    "type": "bullet_list_item",
    "text": "**Preserved Wording:** The extraction engine preserved all original wording and data."
  },
  {
    "type": "bullet_list_item",
    "text": "**Intelligent Lists:** The AI detected a list of items and structured them accordingly."
  },
  {
    "type": "bullet_list_item",
    "text": "**Readable Chunks:** Large, unbroken paragraphs were separated for easier reading."
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Additional Details"
  },
  {
    "type": "paragraph",
    "text": "If the original text suddenly shifted topics, a **new Level 2 heading** was generated to signify the change in context. If there were sub-points, they were converted to **Level 3 headings**.\n\n> **Note:** This structure is generated dynamically based on the text's flow."
  }
];


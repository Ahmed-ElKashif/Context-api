export const instructions = `
- 🔴 CRITICAL: Structure the document as a study guide for students.
- Use Level 1 for the overarching subject or course title.
- Use Level 2 for Modules, Chapters, or major topics.
- Use Level 3 for Sub-topics, Key Concepts, and Terminology.
- When listing definitions or flashcard-style concepts, use \`bulletItems\` where the term is in **bold** followed by its definition.
- Group review questions together under a Level 3 heading called "Review Questions" using blockquotes for the instructions.
- Do not use any emojis.
`;

export const example = [
  {
    "type": "heading",
    "level": 1,
    "text": "Biology 101: Final Exam Study Guide"
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Module 1: Cellular Biology"
  },
  {
    "type": "paragraph",
    "text": "This module covers the basic structure and function of cells, including the differences between plant and animal cells.\n\n---"
  },
  {
    "type": "heading",
    "level": 3,
    "text": "Key Concepts & Terminology"
  },
  {
    "type": "bullet_list_item",
    "text": "**Mitochondria**: The powerhouse of the cell, responsible for ATP production."
  },
  {
    "type": "bullet_list_item",
    "text": "**Nucleus**: Contains the cell's genetic material (DNA)."
  },
  {
    "type": "bullet_list_item",
    "text": "Cell Membrane**: A semi-permeable membrane that regulates what enters and exits the cell."
  },
  {
    "type": "heading",
    "level": 3,
    "text": "Cellular Respiration Stages"
  },
  {
    "type": "numbered_list_item",
    "text": "Glycolysis"
  },
  {
    "type": "numbered_list_item",
    "text": "Krebs Cycle"
  },
  {
    "type": "numbered_list_item",
    "text": "Electron Transport Chain"
  },
  {
    "type": "heading",
    "level": 3,
    "text": "Review Questions"
  },
  {
    "type": "quote",
    "text": "**Note:** Try answering these without looking at your notes."
  },
  {
    "type": "numbered_list_item",
    "text": "What are the main differences between prokaryotic and eukaryotic cells?"
  },
  {
    "type": "numbered_list_item",
    "text": "Explain the process of photosynthesis."
  }
];


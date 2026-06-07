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
    "heading": "Biology 101: Final Exam Study Guide",
    "level": 1
  },
  {
    "heading": "Module 1: Cellular Biology",
    "level": 2,
    "content": "This module covers the basic structure and function of cells, including the differences between plant and animal cells.\n\n---"
  },
  {
    "heading": "Key Concepts & Terminology",
    "level": 3,
    "bulletItems": [
      "**Mitochondria**: The powerhouse of the cell, responsible for ATP production.",
      "**Nucleus**: Contains the cell's genetic material (DNA).",
      "**Cell Membrane**: A semi-permeable membrane that regulates what enters and exits the cell."
    ]
  },
  {
    "heading": "Cellular Respiration Stages",
    "level": 3,
    "numberedItems": [
      "1. Glycolysis",
      "2. Krebs Cycle",
      "3. Electron Transport Chain"
    ]
  },
  {
    "heading": "Review Questions",
    "level": 3,
    "content": "> **Note:** Try answering these without looking at your notes.",
    "numberedItems": [
      "1. What are the main differences between prokaryotic and eukaryotic cells?",
      "2. Explain the process of photosynthesis."
    ]
  }
];


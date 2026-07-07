export const instructions = `
- 🔴 CRITICAL: Each question MUST be a separate level 3 section.
- Convert all multiple choice labels to uppercase A), B), C), D) and bold them (**A)**).
- For True/False, strip prefixes and append "_(       )_" to the statement.
- Code snippets inside questions must be formatted using fenced code blocks (\`\`\`language).
- Do not use any emojis.
`;

export const example = [
  {
    "type": "heading",
    "level": 1,
    "text": "FINAL EXAM: Web Development"
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Exam Information"
  },
  {
    "type": "bullet_list_item",
    "text": "**Instructor:** Dr. Jane Smith"
  },
  {
    "type": "bullet_list_item",
    "text": "Date:** June 4, 2026"
  },
  {
    "type": "bullet_list_item",
    "text": "**Time Limit:** 60 minutes"
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Section 1 — Multiple Choice"
  },
  {
    "type": "quote",
    "text": "**Instructions:** Circle the correct answer for each question."
  },
  {
    "type": "heading",
    "level": 3,
    "text": "Question 1"
  },
  {
    "type": "paragraph",
    "text": "What is the primary purpose of the React library?"
  },
  {
    "type": "mcq_option",
    "letter": "A",
    "text": "To manage relational databases"
  },
  {
    "type": "mcq_option",
    "letter": "B",
    "text": "To build user interfaces using components"
  },
  {
    "type": "mcq_option",
    "letter": "C",
    "text": "To compile C++ code into machine code"
  },
  {
    "type": "mcq_option",
    "letter": "D",
    "text": "To style web pages with utility classes"
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Section 2 — True or False"
  },
  {
    "type": "heading",
    "level": 3,
    "text": "Question 2"
  },
  {
    "type": "paragraph",
    "text": "**Statement:** React is primarily used for backend development. _(       )_"
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Section 3 — Code Analysis"
  },
  {
    "type": "heading",
    "level": 3,
    "text": "Code Snippet"
  },
  {
    "type": "code",
    "language": "javascript",
    "text": "function App() {\n  return <h1>Hello World</h1>;\n}"
  },
  {
    "type": "heading",
    "level": 3,
    "text": "Question 3"
  },
  {
    "type": "paragraph",
    "text": "Explain what the code snippet above renders to the DOM."
  },
  {
    "type": "bullet_list_item",
    "text": "Ensure you mention **JSX**."
  },
  {
    "type": "bullet_list_item",
    "text": "Keep the answer under 50 words."
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Section 4 — Matching"
  },
  {
    "type": "quote",
    "text": "**Instructions:** Match the terms on the left with the correct definitions on the right."
  },
  {
    "type": "heading",
    "level": 3,
    "text": "Terms & Definitions"
  },
  {
    "type": "table",
    "headers": [
      "Term",
      "Definition"
    ],
    "rows": [
      [
        "1. State",
        "**A)** Data passed down from a parent component."
      ],
      [
        "2. Props",
        "**B)** Internal data managed by the component itself."
      ],
      [
        "3. Effect",
        "**C)** A side-effect operation like fetching data."
      ]
    ]
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Section 5 — Essay"
  },
  {
    "type": "heading",
    "level": 3,
    "text": "Question 4"
  },
  {
    "type": "paragraph",
    "text": "Discuss the differences between **Server-Side Rendering (SSR)** and **Client-Side Rendering (CSR)**. Provide at least two pros and cons for each approach.\n\n---"
  }
];


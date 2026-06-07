export const instructions = `
- 🔴 CRITICAL: Each question MUST be a separate level 3 section.
- Convert all multiple choice labels to uppercase A), B), C), D) and bold them (**A)**).
- For True/False, strip prefixes and append "_(       )_" to the statement.
- Code snippets inside questions must be formatted using fenced code blocks (\`\`\`language).
- Do not use any emojis.
`;

export const example = [
  {
    "heading": "FINAL EXAM: Web Development",
    "level": 1
  },
  {
    "heading": "Exam Information",
    "level": 2,
    "bulletItems": [
      "**Instructor:** Dr. Jane Smith",
      "**Date:** June 4, 2026",
      "**Time Limit:** 60 minutes"
    ]
  },
  {
    "heading": "Section 1 — Multiple Choice",
    "level": 2,
    "content": "> **Instructions:** Circle the correct answer for each question."
  },
  {
    "heading": "Question 1",
    "level": 3,
    "content": "What is the primary purpose of the React library?",
    "bulletItems": [
      "**A)** To manage relational databases",
      "**B)** To build user interfaces using components",
      "**C)** To compile C++ code into machine code",
      "**D)** To style web pages with utility classes"
    ]
  },
  {
    "heading": "Section 2 — True or False",
    "level": 2
  },
  {
    "heading": "Question 2",
    "level": 3,
    "content": "**Statement:** React is primarily used for backend development. _(       )_"
  },
  {
    "heading": "Section 3 — Code Analysis",
    "level": 2
  },
  {
    "heading": "Code Snippet",
    "level": 3,
    "content": "\`\`\`javascript\nfunction App() {\n  return <h1>Hello World</h1>;\n}\n\`\`\`"
  },
  {
    "heading": "Question 3",
    "level": 3,
    "content": "Explain what the code snippet above renders to the DOM.",
    "bulletItems": [
      "Ensure you mention **JSX**.",
      "Keep the answer under 50 words."
    ]
  },
  {
    "heading": "Section 4 — Matching",
    "level": 2,
    "content": "> **Instructions:** Match the terms on the left with the correct definitions on the right."
  },
  {
    "heading": "Terms & Definitions",
    "level": 3,
    "content": "| Term | Definition |\n| --- | --- |\n| 1. State | **A)** Data passed down from a parent component. |\n| 2. Props | **B)** Internal data managed by the component itself. |\n| 3. Effect | **C)** A side-effect operation like fetching data. |"
  },
  {
    "heading": "Section 5 — Essay",
    "level": 2
  },
  {
    "heading": "Question 4",
    "level": 3,
    "content": "Discuss the differences between **Server-Side Rendering (SSR)** and **Client-Side Rendering (CSR)**. Provide at least two pros and cons for each approach.\n\n---\n"
  }
];


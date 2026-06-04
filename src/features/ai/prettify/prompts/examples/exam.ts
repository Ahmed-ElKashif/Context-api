export const instructions = `
- 🔴 CRITICAL: Each question MUST be a separate level 3 section.
- Convert all multiple choice labels to uppercase A), B), C), D).
- For True/False, strip prefixes and append "(       )" to the statement.
- Code snippets inside questions must be preserved verbatim.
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
      "<b>Instructor:</b> Dr. Jane Smith",
      "<b>Date:</b> June 4, 2026",
      "<b>Time Limit:</b> 60 minutes"
    ]
  },
  {
    "heading": "Section 1 — Multiple Choice",
    "level": 2,
    "content": "Circle the correct answer for each question."
  },
  {
    "heading": "Question 1",
    "level": 3,
    "content": "What is the primary purpose of the React library?",
    "bulletItems": [
      "<b>A)</b> To manage relational databases",
      "<b>B)</b> To build user interfaces using components",
      "<b>C)</b> To compile C++ code into machine code",
      "<b>D)</b> To style web pages with utility classes"
    ]
  },
  {
    "heading": "Section 2 — True or False",
    "level": 2
  },
  {
    "heading": "Question 2",
    "level": 3,
    "content": "<b>Statement:</b> React is primarily used for backend development. (       )"
  },
  {
    "heading": "Section 3 — Fill in the Blanks",
    "level": 2
  },
  {
    "heading": "Question 3",
    "level": 3,
    "content": "<b>Complete the sentence:</b> The Hook used to manage state in a functional component is called ______________."
  },
  {
    "heading": "Section 4 — Code Analysis",
    "level": 2
  },
  {
    "heading": "Code Snippet",
    "level": 3,
    "content": "function App() {\n  return <h1>Hello World</h1>;\n}"
  },
  {
    "heading": "Question 4",
    "level": 3,
    "content": "Explain what the code snippet above renders to the DOM.",
    "bulletItems": [
      "Ensure you mention JSX.",
      "Keep the answer under 50 words."
    ]
  },
  {
    "heading": "Section 5 — Matching",
    "level": 2,
    "content": "Match the terms on the left with the correct definitions on the right."
  },
  {
    "heading": "Terms",
    "level": 3,
    "numberedItems": [
      "State",
      "Props",
      "Effect"
    ]
  },
  {
    "heading": "Definitions",
    "level": 3,
    "bulletItems": [
      "<b>A)</b> Data passed down from a parent component.",
      "<b>B)</b> Internal data managed by the component itself.",
      "<b>C)</b> A side-effect operation like fetching data."
    ]
  },
  {
    "heading": "Section 6 — Essay",
    "level": 2
  },
  {
    "heading": "Question 5",
    "level": 3,
    "content": "Discuss the differences between Server-Side Rendering (SSR) and Client-Side Rendering (CSR). Provide at least two pros and cons for each approach."
  }
];

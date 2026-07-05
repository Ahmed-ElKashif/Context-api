export const instructions = `
- 🔴 CRITICAL: Structure the document as a math or science problem set.
- Use Level 1 for the Assignment Title.
- Use Level 2 for each Problem number.
- Use bullet points for 'Given' information and a code block (using \`\`\`math) for the step-by-step 'Solution'.
- Do not use any emojis.
`;

export const example = [
  {
    "type": "heading",
    "level": 1,
    "text": "Calculus III: Homework Assignment 4"
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Problem 1"
  },
  {
    "type": "paragraph",
    "text": "Find the partial derivatives of the function."
  },
  {
    "type": "heading",
    "level": 3,
    "text": "Given"
  },
  {
    "type": "bullet_list_item",
    "text": "Function: f(x,y) = x^2 * y + y^3"
  },
  {
    "type": "heading",
    "level": 3,
    "text": "Solution"
  },
  {
    "type": "code",
    "language": "math",
    "text": "// Partial derivative with respect to x (treat y as constant)\n∂f/∂x = 2xy\n\n// Partial derivative with respect to y (treat x as constant)\n∂f/∂y = x^2 + 3y^2"
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Problem 2"
  },
  {
    "type": "paragraph",
    "text": "Evaluate the double integral over the rectangular region R."
  },
  {
    "type": "heading",
    "level": 3,
    "text": "Given"
  },
  {
    "type": "bullet_list_item",
    "text": "Region R: 0 ≤ x ≤ 2, 1 ≤ y ≤ 3"
  },
  {
    "type": "bullet_list_item",
    "text": "Function: f(x,y) = xy"
  }
];
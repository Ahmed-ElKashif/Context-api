export const instructions = `
- 🔴 CRITICAL: Structure the document as a math or science problem set.
- Use Level 1 for the Assignment Title.
- Use Level 2 for each Problem number.
- Use bullet points for 'Given' information and a code block (using \`\`\`math) for the step-by-step 'Solution'.
- Do not use any emojis.
`;

export const example = [
  { "heading": "Calculus III: Homework Assignment 4", "level": 1 },
  { "heading": "Problem 1", "level": 2, "content": "Find the partial derivatives of the function." },
  { "heading": "Given", "level": 3, "bulletItems": ["Function: f(x,y) = x^2 * y + y^3"] },
  { "heading": "Solution", "level": 3, "content": "\`\`\`math\n// Partial derivative with respect to x (treat y as constant)\n∂f/∂x = 2xy\n\n// Partial derivative with respect to y (treat x as constant)\n∂f/∂y = x^2 + 3y^2\n\`\`\`" },
  { "heading": "Problem 2", "level": 2, "content": "Evaluate the double integral over the rectangular region R." },
  { "heading": "Given", "level": 3, "bulletItems": ["Region R: 0 ≤ x ≤ 2, 1 ≤ y ≤ 3", "Function: f(x,y) = xy"] }
];
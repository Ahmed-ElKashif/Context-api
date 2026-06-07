export const instructions = `
- 🔴 CRITICAL: Structure the document as a formal HR Interview Feedback or Review form.
- Use Level 1 for the Candidate Name and Role.
- Use Level 2 for sections like "Candidate Info", "Technical Skills", "Cultural Fit", "Strengths", "Weaknesses", and "Final Verdict".
- Group bullet points under strengths and weaknesses using \`bulletItems\`.
- Use **bold** markdown for emphasis.
- Do not use any emojis.
`;

export const example = [
  {
    "heading": "Interview Feedback: John Doe (Senior Frontend Engineer)",
    "level": 1
  },
  {
    "heading": "Candidate Info",
    "level": 2,
    "bulletItems": [
      "**Interviewer:** Alice (Engineering Manager)",
      "**Date:** June 5, 2026",
      "**Stage:** Final System Design Round"
    ]
  },
  {
    "heading": "Technical Assessment",
    "level": 2,
    "content": "John demonstrated a deep understanding of React's rendering lifecycle and efficiently designed a highly scalable frontend architecture for the mock e-commerce scenario.\n\n---"
  },
  {
    "heading": "Strengths",
    "level": 2,
    "bulletItems": [
      "Excellent communication skills; explained complex concepts clearly.",
      "Strong grasp of state management tradeoffs (Redux vs Context API).",
      "Proactive in addressing accessibility (a11y) concerns without prompting."
    ]
  },
  {
    "heading": "Areas for Improvement",
    "level": 2,
    "bulletItems": [
      "Less experienced with Next.js App Router specifically.",
      "Struggled slightly when estimating cloud infrastructure costs for SSR."
    ]
  },
  {
    "heading": "Cultural Fit",
    "level": 2,
    "content": "John aligns well with our core value of 'Egoless Engineering'. He was highly receptive to feedback during the pair programming session."
  },
  {
    "heading": "Final Verdict",
    "level": 2,
    "content": "> **STRONG HIRE.** John brings the exact mix of technical depth and mentorship ability we need for the growing frontend team."
  }
];


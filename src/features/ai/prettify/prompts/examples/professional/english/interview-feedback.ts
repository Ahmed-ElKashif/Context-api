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
    "type": "heading",
    "level": 1,
    "text": "Interview Feedback: John Doe (Senior Frontend Engineer)"
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Candidate Info"
  },
  {
    "type": "bullet_list_item",
    "text": "**Interviewer:** Alice (Engineering Manager)"
  },
  {
    "type": "bullet_list_item",
    "text": "Date:** June 5, 2026"
  },
  {
    "type": "bullet_list_item",
    "text": "**Stage:** Final System Design Round"
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Technical Assessment"
  },
  {
    "type": "paragraph",
    "text": "John demonstrated a deep understanding of React's rendering lifecycle and efficiently designed a highly scalable frontend architecture for the mock e-commerce scenario.\n\n---"
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Strengths"
  },
  {
    "type": "bullet_list_item",
    "text": "Excellent communication skills; explained complex concepts clearly."
  },
  {
    "type": "bullet_list_item",
    "text": "Strong grasp of state management tradeoffs (Redux vs Context API)."
  },
  {
    "type": "bullet_list_item",
    "text": "Proactive in addressing accessibility (a11y) concerns without prompting."
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Areas for Improvement"
  },
  {
    "type": "bullet_list_item",
    "text": "Less experienced with Next.js App Router specifically."
  },
  {
    "type": "bullet_list_item",
    "text": "Struggled slightly when estimating cloud infrastructure costs for SSR."
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Cultural Fit"
  },
  {
    "type": "paragraph",
    "text": "John aligns well with our core value of 'Egoless Engineering'. He was highly receptive to feedback during the pair programming session."
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Final Verdict"
  },
  {
    "type": "quote",
    "text": "**STRONG HIRE.** John brings the exact mix of technical depth and mentorship ability we need for the growing frontend team."
  }
];


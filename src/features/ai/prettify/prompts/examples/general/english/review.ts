export const instructions = `
- 🔴 CRITICAL: Structure the document as an Opinion/Critique or Review.
- Use Level 1 for the Item/Media being reviewed.
- Use Level 2 for the Rating (e.g., "Rating: 4.5/5 Stars").
- Use Level 2 for thematic sections like "Pros", "Cons", "Detailed Thoughts", and "Final Verdict".
- Use \`bulletItems\` to list the Pros and Cons cleanly.
- Use blockquotes (">") for the final verdict summary.
- Do not use any emojis.
`;

export const example = [
  {
    "type": "heading",
    "level": 1,
    "text": "Book Review: The Martian by Andy Weir"
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Overall Rating: 4.5 / 5 Stars"
  },
  {
    "type": "paragraph",
    "text": "---"
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Pros"
  },
  {
    "type": "bullet_list_item",
    "text": "Incredibly scientifically accurate without being overly dense."
  },
  {
    "type": "bullet_list_item",
    "text": "The protagonist, Mark Watney, has a fantastic, sarcastic sense of humor."
  },
  {
    "type": "bullet_list_item",
    "text": "Fast-paced pacing that creates genuine suspense and tension."
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Cons"
  },
  {
    "type": "bullet_list_item",
    "text": "Some of the secondary characters back on Earth felt a bit one-dimensional."
  },
  {
    "type": "bullet_list_item",
    "text": "Heavy reliance on math and botany calculations might bore some readers."
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Detailed Thoughts"
  },
  {
    "type": "paragraph",
    "text": "I picked this up on a recommendation and could not put it down. The premise of being stranded alone on a hostile planet is terrifying, but Weir grounds it entirely in hard science. You really feel like you are solving the problems alongside Watney. The transition between his isolated journal logs and the desperate scramble at NASA works perfectly to escalate the stakes."
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Final Verdict"
  },
  {
    "type": "quote",
    "text": "**Highly Recommended.** It is a brilliant survival story that celebrates human ingenuity and resilience. If you enjoy hard sci-fi or just a really competent protagonist solving impossible problems, this is a must-read."
  }
];

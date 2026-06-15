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
    "heading": "Book Review: The Martian by Andy Weir",
    "level": 1
  },
  {
    "heading": "Overall Rating: 4.5 / 5 Stars",
    "level": 2,
    "content": "---\n"
  },
  {
    "heading": "Pros",
    "level": 2,
    "bulletItems": [
      "Incredibly scientifically accurate without being overly dense.",
      "The protagonist, Mark Watney, has a fantastic, sarcastic sense of humor.",
      "Fast-paced pacing that creates genuine suspense and tension."
    ]
  },
  {
    "heading": "Cons",
    "level": 2,
    "bulletItems": [
      "Some of the secondary characters back on Earth felt a bit one-dimensional.",
      "Heavy reliance on math and botany calculations might bore some readers."
    ]
  },
  {
    "heading": "Detailed Thoughts",
    "level": 2,
    "content": "I picked this up on a recommendation and could not put it down. The premise of being stranded alone on a hostile planet is terrifying, but Weir grounds it entirely in hard science. You really feel like you are solving the problems alongside Watney. The transition between his isolated journal logs and the desperate scramble at NASA works perfectly to escalate the stakes."
  },
  {
    "heading": "Final Verdict",
    "level": 2,
    "content": "> **Highly Recommended.** It is a brilliant survival story that celebrates human ingenuity and resilience. If you enjoy hard sci-fi or just a really competent protagonist solving impossible problems, this is a must-read."
  }
];

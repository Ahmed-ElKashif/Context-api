export const instructions = `
- 🔴 CRITICAL: Clean up and structure raw spoken transcripts into a professional summary.
- Strip out filler words ("um", "like", "so essentially").
- Extract the core ideas into a "Key Takeaways" section.
- Extract any new terms into a "Definitions" section using \`bulletItems\` with the terms bolded.
- Extract explicit action items or homework into an "Action Items" section using \`numberedItems\`.
- Use blockquotes for important announcements.
- Do not use any emojis.
`;

export const example = [
  {
    "heading": "Lecture Transcript: Machine Learning Basics",
    "level": 1
  },
  {
    "heading": "Overview",
    "level": 2,
    "content": "This lecture introduced the foundational concepts of supervised learning, distinguishing between regression and classification tasks.\n\n> **Announcement:** The midterm will cover everything up to this lecture."
  },
  {
    "heading": "Key Takeaways",
    "level": 2,
    "bulletItems": [
      "Supervised learning requires labeled training data.",
      "Regression predicts continuous values, whereas classification predicts discrete categories.",
      "Overfitting occurs when a model learns the training data too well, failing to generalize."
    ]
  },
  {
    "heading": "Definitions",
    "level": 2,
    "content": "---\n",
    "bulletItems": [
      "**Features:** The independent variables or input data used by the model to make predictions.",
      "**Labels:** The dependent variable or output data the model is trying to predict."
    ]
  },
  {
    "heading": "Homework / Action Items",
    "level": 2,
    "numberedItems": [
      "1. Read Chapter 2 of the textbook before Thursday's lab.",
      "2. Install the `scikit-learn` library in your Python environment.",
      "3. Complete the linear regression exercise on the course portal."
    ]
  }
];


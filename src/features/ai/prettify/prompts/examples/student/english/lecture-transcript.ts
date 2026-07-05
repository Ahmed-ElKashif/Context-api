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
    "type": "heading",
    "level": 1,
    "text": "Lecture Transcript: Machine Learning Basics"
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Overview"
  },
  {
    "type": "paragraph",
    "text": "This lecture introduced the foundational concepts of supervised learning, distinguishing between regression and classification tasks.\n\n> **Announcement:** The midterm will cover everything up to this lecture."
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Key Takeaways"
  },
  {
    "type": "bullet_list_item",
    "text": "Supervised learning requires labeled training data."
  },
  {
    "type": "bullet_list_item",
    "text": "Regression predicts continuous values, whereas classification predicts discrete categories."
  },
  {
    "type": "bullet_list_item",
    "text": "Overfitting occurs when a model learns the training data too well, failing to generalize."
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Definitions"
  },
  {
    "type": "paragraph",
    "text": "---"
  },
  {
    "type": "bullet_list_item",
    "text": "Features:** The independent variables or input data used by the model to make predictions."
  },
  {
    "type": "bullet_list_item",
    "text": "**Labels:** The dependent variable or output data the model is trying to predict."
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Homework / Action Items"
  },
  {
    "type": "numbered_list_item",
    "text": "Read Chapter 2 of the textbook before Thursday's lab."
  },
  {
    "type": "numbered_list_item",
    "text": "Install the `scikit-learn` library in your Python environment."
  },
  {
    "type": "numbered_list_item",
    "text": "Complete the linear regression exercise on the course portal."
  }
];


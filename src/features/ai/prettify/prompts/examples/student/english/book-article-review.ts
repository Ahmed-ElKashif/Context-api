export const instructions = `
- 🔴 CRITICAL: Structure the document as a book or article review.
- Use Level 1 for the Title of the Review.
- Provide the full publication details in a Level 2 "Publication Details" section using bulletItems.
- Use Level 2 for Summary, Critical Analysis, Strengths/Weaknesses, and Conclusion.
- Do not use any emojis.
`;

export const example = [
  {
    "type": "heading",
    "level": 1,
    "text": "Article Review: The New Economics of Inequality"
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Publication Details"
  },
  {
    "type": "bullet_list_item",
    "text": "Author:** Dr. Aris Thorne"
  },
  {
    "type": "bullet_list_item",
    "text": "**Journal:** Journal of Modern Macroeconomics"
  },
  {
    "type": "bullet_list_item",
    "text": "Date Published:** Spring 2025"
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Summary"
  },
  {
    "type": "paragraph",
    "text": "Thorne argues that modern wealth inequality is driven by technological monopolies rather than traditional capital accumulation. The article spans 50 years of economic data, comparing the tech boom to the industrial revolution."
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Critical Analysis"
  },
  {
    "type": "paragraph",
    "text": "While the data on tech monopolies is compelling, Thorne largely ignores the impact of globalization on wage stagnation in manufacturing sectors. The methodology heavily favors western economic models, leaving a gap in understanding developing economies."
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Strengths and Weaknesses"
  },
  {
    "type": "bullet_list_item",
    "text": "**Strength**: Excellent use of recent longitudinal data and clear data visualizations."
  },
  {
    "type": "bullet_list_item",
    "text": "**Weakness**: Fails to address global supply chain impacts and offshoring."
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Conclusion"
  },
  {
    "type": "paragraph",
    "text": "Overall, this is a thought-provoking piece that is well-suited for advanced macroeconomics students, despite its narrow geographical focus."
  }
];
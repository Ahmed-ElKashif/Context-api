export const instructions = `
- 🔴 CRITICAL: Structure the document as a book or article review.
- Use Level 1 for the Title of the Review.
- Provide the full publication details in a Level 2 "Publication Details" section using bulletItems.
- Use Level 2 for Summary, Critical Analysis, Strengths/Weaknesses, and Conclusion.
- Do not use any emojis.
`;

export const example = [
  { "heading": "Article Review: The New Economics of Inequality", "level": 1 },
  { "heading": "Publication Details", "level": 2, "bulletItems": ["**Author:** Dr. Aris Thorne", "**Journal:** Journal of Modern Macroeconomics", "**Date Published:** Spring 2025"] },
  { "heading": "Summary", "level": 2, "content": "Thorne argues that modern wealth inequality is driven by technological monopolies rather than traditional capital accumulation. The article spans 50 years of economic data, comparing the tech boom to the industrial revolution." },
  { "heading": "Critical Analysis", "level": 2, "content": "While the data on tech monopolies is compelling, Thorne largely ignores the impact of globalization on wage stagnation in manufacturing sectors. The methodology heavily favors western economic models, leaving a gap in understanding developing economies." },
  { "heading": "Strengths and Weaknesses", "level": 2, "bulletItems": ["**Strength**: Excellent use of recent longitudinal data and clear data visualizations.", "**Weakness**: Fails to address global supply chain impacts and offshoring."] },
  { "heading": "Conclusion", "level": 2, "content": "Overall, this is a thought-provoking piece that is well-suited for advanced macroeconomics students, despite its narrow geographical focus." }
];
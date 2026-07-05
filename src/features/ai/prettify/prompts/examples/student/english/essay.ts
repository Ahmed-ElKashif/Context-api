export const instructions = `
- 🔴 CRITICAL: Structure the document as an academic essay.
- Use Level 1 for the Essay Title.
- Extract any metadata (Author, Course, Date) into a Level 2 "Details" section using bulletItems with bolded labels.
- Use Level 2 for main sections like Introduction, Body Paragraphs, and Conclusion.
- Use blockquotes (> ) for long direct quotes.
- Keep the essay text well-formatted, utilizing italics for book titles.
- Do not use any emojis.
`;

export const example = [
  {
    "type": "heading",
    "level": 1,
    "text": "The Impact of Artificial Intelligence on Modern Education"
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Submission Details"
  },
  {
    "type": "bullet_list_item",
    "text": "Author:** Alex Johnson"
  },
  {
    "type": "bullet_list_item",
    "text": "Course:** SOC 302 - Technology and Society"
  },
  {
    "type": "bullet_list_item",
    "text": "Date:** November 14, 2026"
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Introduction"
  },
  {
    "type": "paragraph",
    "text": "Artificial Intelligence (AI) has rapidly transformed various sectors, and education is no exception. This essay explores the profound impacts of AI on learning methodologies, focusing on the dichotomy between personalized learning and the erosion of critical thinking skills."
  },
  {
    "type": "heading",
    "level": 2,
    "text": "AI as a Personalized Tutor"
  },
  {
    "type": "paragraph",
    "text": "One of the most significant advantages of AI in education is its ability to provide personalized learning experiences. Adaptive algorithms tailor content to individual student needs, ensuring that no student is left behind.\n\n> \"AI tutors can identify a student's weak points in real-time and adjust the curriculum dynamically, leading to a 30% increase in retention rates.\" (Smith, 2025)"
  },
  {
    "type": "heading",
    "level": 2,
    "text": "The Threat to Critical Thinking"
  },
  {
    "type": "paragraph",
    "text": "Despite its advantages, the over-reliance on AI models for writing and problem-solving poses a severe threat. As noted in _The Glass Cage_ by Nicholas Carr, automation can lead to cognitive degradation."
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Conclusion"
  },
  {
    "type": "paragraph",
    "text": "In conclusion, while AI presents challenges such as academic integrity and cognitive decline, its potential to revolutionize personalized learning is undeniable. Educators must strike a balance, utilizing AI as a tool rather than a crutch."
  }
];
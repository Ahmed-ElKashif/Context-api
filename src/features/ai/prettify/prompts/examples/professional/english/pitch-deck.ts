export const instructions = `
- 🔴 CRITICAL: Structure the document as a slide-by-slide Pitch Deck or Presentation Outline.
- Use Level 1 for the Presentation Title.
- Use Level 2 for each Slide (e.g., "Slide 1: The Problem", "Slide 2: The Solution").
- Extract the core talking points or bullet points for each slide into \`bulletItems\`.
- Keep text concise, as it is intended for a presentation format.
- Use **bold** markdown to emphasize key terms.
- Do not use any emojis.
`;

export const example = [
  {
    "heading": "Series A Pitch Deck: Prettify AI",
    "level": 1
  },
  {
    "heading": "Slide 1: Title & Hook",
    "level": 2,
    "content": "**Prettify AI:** Turning unstructured chaos into business intelligence.\n\n---"
  },
  {
    "heading": "Slide 2: The Problem",
    "level": 2,
    "bulletItems": [
      "Knowledge workers spend 20% of their day formatting and searching through messy documents.",
      "Legacy OCR tools extract raw text but fail to understand semantic structure.",
      "Manual data entry costs enterprises billions annually."
    ]
  },
  {
    "heading": "Slide 3: The Solution",
    "level": 2,
    "bulletItems": [
      "An LLM-powered ingestion engine that automatically classifies document types.",
      "Transforms raw text into pristine, highly structured JSON layouts instantly.",
      "Integrates directly into existing enterprise workflows via API."
    ]
  },
  {
    "heading": "Slide 4: Market Size (TAM/SAM/SOM)",
    "level": 2,
    "bulletItems": [
      "**TAM:** $50B Global Intelligent Document Processing Market.",
      "**SAM:** $15B Cloud-native enterprise document APIs.",
      "**SOM:** $50M target ARR by year 3 targeting mid-market tech firms."
    ]
  },
  {
    "heading": "Slide 5: Competitive Advantage",
    "level": 2,
    "content": "> Unlike competitors who rely on rigid OCR templates, our dynamic LLM approach adapts to any formatting anomaly instantly."
  },
  {
    "heading": "Slide 6: The Ask",
    "level": 2,
    "bulletItems": [
      "Raising $10M Series A.",
      "Funds allocated to 60% R&D, 30% GTM strategy, 10% operational expansion."
    ]
  }
];


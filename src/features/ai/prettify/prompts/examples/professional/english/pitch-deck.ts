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
    "type": "heading",
    "level": 1,
    "text": "Series A Pitch Deck: Prettify AI"
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Slide 1: Title & Hook"
  },
  {
    "type": "paragraph",
    "text": "**Prettify AI:** Turning unstructured chaos into business intelligence.\n\n---"
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Slide 2: The Problem"
  },
  {
    "type": "bullet_list_item",
    "text": "Knowledge workers spend 20% of their day formatting and searching through messy documents."
  },
  {
    "type": "bullet_list_item",
    "text": "Legacy OCR tools extract raw text but fail to understand semantic structure."
  },
  {
    "type": "bullet_list_item",
    "text": "Manual data entry costs enterprises billions annually."
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Slide 3: The Solution"
  },
  {
    "type": "bullet_list_item",
    "text": "An LLM-powered ingestion engine that automatically classifies document types."
  },
  {
    "type": "bullet_list_item",
    "text": "Transforms raw text into pristine, highly structured JSON layouts instantly."
  },
  {
    "type": "bullet_list_item",
    "text": "Integrates directly into existing enterprise workflows via API."
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Slide 4: Market Size (TAM/SAM/SOM)"
  },
  {
    "type": "bullet_list_item",
    "text": "**TAM:** $50B Global Intelligent Document Processing Market."
  },
  {
    "type": "bullet_list_item",
    "text": "**SAM:** $15B Cloud-native enterprise document APIs."
  },
  {
    "type": "bullet_list_item",
    "text": "**SOM:** $50M target ARR by year 3 targeting mid-market tech firms."
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Slide 5: Competitive Advantage"
  },
  {
    "type": "quote",
    "text": "Unlike competitors who rely on rigid OCR templates, our dynamic LLM approach adapts to any formatting anomaly instantly."
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Slide 6: The Ask"
  },
  {
    "type": "bullet_list_item",
    "text": "Raising $10M Series A."
  },
  {
    "type": "bullet_list_item",
    "text": "Funds allocated to 60% R&D, 30% GTM strategy, 10% operational expansion."
  }
];


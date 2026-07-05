export const instructions = `
- 🔴 CRITICAL: Structure the document as an academic literature review.
- Use Level 1 for the Review Title.
- Extract the core research question into an italicized blockquote.
- Use Level 2 for thematic groupings of the literature.
- Use Level 3 for specific authors, sub-themes, or methodologies.
- Do not use any emojis.
`;

export const example = [
  {
    "type": "heading",
    "level": 1,
    "text": "Literature Review: Renewable Energy Adoption in Urban Areas"
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Research Question"
  },
  {
    "type": "quote",
    "text": "_What are the primary socioeconomic barriers to residential solar panel adoption in high-density urban environments?_"
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Economic Barriers"
  },
  {
    "type": "paragraph",
    "text": "A major theme in the literature is the high initial capital cost required for solar and wind installations, despite long-term savings."
  },
  {
    "type": "heading",
    "level": 3,
    "text": "Cost-Benefit Analyses"
  },
  {
    "type": "paragraph",
    "text": "Smith et al. (2020) conducted a cost-benefit analysis of residential solar panels, finding that without government subsidies, the ROI period exceeds 15 years. Conversely, **Johnson & Lee (2022)** argue that rising grid electricity costs have recently reduced this ROI period to under 8 years."
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Infrastructural Challenges"
  },
  {
    "type": "paragraph",
    "text": "Beyond economics, physical constraints in urban environments limit adoption."
  },
  {
    "type": "heading",
    "level": 3,
    "text": "Roof-space Limitations"
  },
  {
    "type": "paragraph",
    "text": "Multi-family housing units typically lack sufficient roof space per capita to generate meaningful solar output (Chen, 2021)."
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Conclusion"
  },
  {
    "type": "paragraph",
    "text": "Overall, while technological efficiency has improved, economic barriers remain the primary obstacle to widespread urban adoption, necessitating robust public policy interventions."
  }
];
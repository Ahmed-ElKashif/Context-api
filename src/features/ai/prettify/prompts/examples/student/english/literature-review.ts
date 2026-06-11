export const instructions = `
- 🔴 CRITICAL: Structure the document as an academic literature review.
- Use Level 1 for the Review Title.
- Extract the core research question into an italicized blockquote.
- Use Level 2 for thematic groupings of the literature.
- Use Level 3 for specific authors, sub-themes, or methodologies.
- Do not use any emojis.
`;

export const example = [
  { "heading": "Literature Review: Renewable Energy Adoption in Urban Areas", "level": 1 },
  { "heading": "Research Question", "level": 2, "content": "> _What are the primary socioeconomic barriers to residential solar panel adoption in high-density urban environments?_" },
  { "heading": "Economic Barriers", "level": 2, "content": "A major theme in the literature is the high initial capital cost required for solar and wind installations, despite long-term savings." },
  { "heading": "Cost-Benefit Analyses", "level": 3, "content": "Smith et al. (2020) conducted a cost-benefit analysis of residential solar panels, finding that without government subsidies, the ROI period exceeds 15 years. Conversely, **Johnson & Lee (2022)** argue that rising grid electricity costs have recently reduced this ROI period to under 8 years." },
  { "heading": "Infrastructural Challenges", "level": 2, "content": "Beyond economics, physical constraints in urban environments limit adoption." },
  { "heading": "Roof-space Limitations", "level": 3, "content": "Multi-family housing units typically lack sufficient roof space per capita to generate meaningful solar output (Chen, 2021)." },
  { "heading": "Conclusion", "level": 2, "content": "Overall, while technological efficiency has improved, economic barriers remain the primary obstacle to widespread urban adoption, necessitating robust public policy interventions." }
];
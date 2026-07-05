export const instructions = `
- 🔴 CRITICAL: Structure the document as a formal SWOT Analysis.
- Use Level 1 for the main Title (e.g., "SWOT Analysis: [Subject]").
- Use Level 2 for the four major quadrants: Strengths, Weaknesses, Opportunities, and Threats.
- Use \`bulletItems\` under each quadrant to list the specific points.
- Ensure the tone is analytical, objective, and strategic.
- Do not use any emojis.
`;

export const example = [
  {
    "type": "heading",
    "level": 1,
    "text": "SWOT Analysis: Launching 'EcoStream' Renewable Product Line"
  },
  {
    "type": "heading",
    "level": 2,
    "text": "1. Strengths (Internal, Positive)"
  },
  {
    "type": "bullet_list_item",
    "text": "Brand Reputation:** Established trust in the market for high-quality engineering."
  },
  {
    "type": "bullet_list_item",
    "text": "**Patented Technology:** Exclusive rights to the new solar-capture matrix design."
  },
  {
    "type": "bullet_list_item",
    "text": "**Supply Chain:** Strong existing relationships with sustainable material vendors."
  },
  {
    "type": "heading",
    "level": 2,
    "text": "2. Weaknesses (Internal, Negative)"
  },
  {
    "type": "bullet_list_item",
    "text": "**High Initial Costs:** R&D and initial manufacturing setup require significant capital."
  },
  {
    "type": "bullet_list_item",
    "text": "**Lack of Expertise:** Current sales team lacks experience in the renewable energy sector."
  },
  {
    "type": "bullet_list_item",
    "text": "**Production Capacity:** Initial manufacturing volume is capped at 10,000 units per month."
  },
  {
    "type": "heading",
    "level": 2,
    "text": "3. Opportunities (External, Positive)"
  },
  {
    "type": "bullet_list_item",
    "text": "Government Subsidies:** New federal tax credits available for green tech initiatives."
  },
  {
    "type": "bullet_list_item",
    "text": "**Market Demand:** 40% year-over-year increase in consumer demand for eco-friendly alternatives."
  },
  {
    "type": "bullet_list_item",
    "text": "Competitor Gap:** Key competitor recently exited the residential solar market."
  },
  {
    "type": "heading",
    "level": 2,
    "text": "4. Threats (External, Negative)"
  },
  {
    "type": "bullet_list_item",
    "text": "**Regulatory Changes:** Potential shifts in international trade tariffs could increase raw material costs."
  },
  {
    "type": "bullet_list_item",
    "text": "**Rapid Technological Shifts:** Competitors may develop cheaper, more efficient alternatives within 18 months."
  },
  {
    "type": "bullet_list_item",
    "text": "Economic Downturn:** A recession could reduce consumer willingness to pay a premium for green tech."
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Strategic Conclusion"
  },
  {
    "type": "paragraph",
    "text": "The EcoStream product line presents a high-reward opportunity that aligns perfectly with our brand's trajectory. To mitigate the identified weaknesses and threats, we must prioritize hiring specialized sales personnel and locking in long-term fixed-price contracts with raw material suppliers before launch."
  }
];

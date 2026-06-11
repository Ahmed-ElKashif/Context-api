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
    "heading": "SWOT Analysis: Launching 'EcoStream' Renewable Product Line",
    "level": 1
  },
  {
    "heading": "1. Strengths (Internal, Positive)",
    "level": 2,
    "bulletItems": [
      "**Brand Reputation:** Established trust in the market for high-quality engineering.",
      "**Patented Technology:** Exclusive rights to the new solar-capture matrix design.",
      "**Supply Chain:** Strong existing relationships with sustainable material vendors."
    ]
  },
  {
    "heading": "2. Weaknesses (Internal, Negative)",
    "level": 2,
    "bulletItems": [
      "**High Initial Costs:** R&D and initial manufacturing setup require significant capital.",
      "**Lack of Expertise:** Current sales team lacks experience in the renewable energy sector.",
      "**Production Capacity:** Initial manufacturing volume is capped at 10,000 units per month."
    ]
  },
  {
    "heading": "3. Opportunities (External, Positive)",
    "level": 2,
    "bulletItems": [
      "**Government Subsidies:** New federal tax credits available for green tech initiatives.",
      "**Market Demand:** 40% year-over-year increase in consumer demand for eco-friendly alternatives.",
      "**Competitor Gap:** Key competitor recently exited the residential solar market."
    ]
  },
  {
    "heading": "4. Threats (External, Negative)",
    "level": 2,
    "bulletItems": [
      "**Regulatory Changes:** Potential shifts in international trade tariffs could increase raw material costs.",
      "**Rapid Technological Shifts:** Competitors may develop cheaper, more efficient alternatives within 18 months.",
      "**Economic Downturn:** A recession could reduce consumer willingness to pay a premium for green tech."
    ]
  },
  {
    "heading": "Strategic Conclusion",
    "level": 2,
    "content": "The EcoStream product line presents a high-reward opportunity that aligns perfectly with our brand's trajectory. To mitigate the identified weaknesses and threats, we must prioritize hiring specialized sales personnel and locking in long-term fixed-price contracts with raw material suppliers before launch."
  }
];

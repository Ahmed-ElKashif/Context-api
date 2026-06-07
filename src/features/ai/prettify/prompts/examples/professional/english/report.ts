export const instructions = `
- The executive summary and findings should be clearly separated.
- Data points and methodologies should use \`numberedItems\` or \`bulletItems\` for readability.
- If charts or tables are described in the text, extract their key metrics into \`bulletItems\`.
- Use **bold** markdown to emphasize key terms.
- Do not use any emojis.
`;

export const example = [
  {
    "heading": "Annual Sustainability Report 2026",
    "level": 1
  },
  {
    "heading": "Executive Summary",
    "level": 2,
    "content": "This report outlines Acme Corp's progress toward achieving its 2030 carbon neutrality goals. In 2026, we successfully reduced our overall carbon footprint by 15% compared to the previous year, primarily through the transition to renewable energy sources across our European manufacturing facilities.\n\n---"
  },
  {
    "heading": "Methodology",
    "level": 2,
    "numberedItems": [
      "1. **Data Collection:** Energy consumption data was aggregated from IoT sensors installed in all Tier 1 facilities.",
      "2. **Calculations:** Carbon equivalency calculations were performed using the GHG Protocol Corporate Accounting Standard.",
      "3. **Verification:** Third-party verification was conducted by EcoAudit Partners LLC."
    ]
  },
  {
    "heading": "Key Findings",
    "level": 2,
    "content": "---\n"
  },
  {
    "heading": "1. Energy Transition",
    "level": 3,
    "content": "Our transition to solar and wind power resulted in massive emissions reductions.",
    "bulletItems": [
      "**Solar Adoption:** 45% of total grid energy in the EU is now solar.",
      "**Cost Savings:** $2.4M saved in energy expenditures in Q3 alone."
    ]
  },
  {
    "heading": "2. Supply Chain Optimization",
    "level": 3,
    "content": "By optimizing logistics routing using AI, fleet emissions dropped significantly. We decommissioned 50 diesel trucks and replaced them with electric alternatives."
  },
  {
    "heading": "Conclusion & Next Steps",
    "level": 2,
    "content": "> While we are ahead of schedule for our EU targets, our APAC facilities require further investment in green infrastructure. The board has approved a $50M green bond initiative for Q1 2027 to address this."
  }
];


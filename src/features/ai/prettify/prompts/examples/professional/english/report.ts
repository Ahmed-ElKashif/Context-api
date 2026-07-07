export const instructions = `
- The executive summary and findings should be clearly separated.
- Data points and methodologies should use \`numberedItems\` or \`bulletItems\` for readability.
- If charts or tables are described in the text, extract their key metrics into \`bulletItems\`.
- Use **bold** markdown to emphasize key terms.
- Do not use any emojis.
`;

export const example = [
  {
    "type": "heading",
    "level": 1,
    "text": "Annual Sustainability Report 2026"
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Executive Summary"
  },
  {
    "type": "paragraph",
    "text": "This report outlines Acme Corp's progress toward achieving its 2030 carbon neutrality goals. In 2026, we successfully reduced our overall carbon footprint by 15% compared to the previous year, primarily through the transition to renewable energy sources across our European manufacturing facilities.\n\n---"
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Methodology"
  },
  {
    "type": "numbered_list_item",
    "text": "**Data Collection:** Energy consumption data was aggregated from IoT sensors installed in all Tier 1 facilities."
  },
  {
    "type": "numbered_list_item",
    "text": "**Calculations:** Carbon equivalency calculations were performed using the GHG Protocol Corporate Accounting Standard."
  },
  {
    "type": "numbered_list_item",
    "text": "**Verification:** Third-party verification was conducted by EcoAudit Partners LLC."
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Key Findings"
  },
  {
    "type": "paragraph",
    "text": "---"
  },
  {
    "type": "heading",
    "level": 3,
    "text": "1. Energy Transition"
  },
  {
    "type": "paragraph",
    "text": "Our transition to solar and wind power resulted in massive emissions reductions."
  },
  {
    "type": "bullet_list_item",
    "text": "**Solar Adoption:** 45% of total grid energy in the EU is now solar."
  },
  {
    "type": "bullet_list_item",
    "text": "Cost Savings:** $2.4M saved in energy expenditures in Q3 alone."
  },
  {
    "type": "heading",
    "level": 3,
    "text": "2. Supply Chain Optimization"
  },
  {
    "type": "paragraph",
    "text": "By optimizing logistics routing using AI, fleet emissions dropped significantly. We decommissioned 50 diesel trucks and replaced them with electric alternatives."
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Conclusion & Next Steps"
  },
  {
    "type": "quote",
    "text": "While we are ahead of schedule for our EU targets, our APAC facilities require further investment in green infrastructure. The board has approved a $50M green bond initiative for Q1 2027 to address this."
  }
];


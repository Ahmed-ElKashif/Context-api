export const instructions = `
- 🔴 CRITICAL: Structure the document as a business or academic case study analysis.
- Use Level 1 for the Case Study Title.
- Use Level 2 for Executive Summary, Problem Statement, Strategic Analysis, and Recommendations.
- Format the recommendations using bulletItems, bolding the core action verb.
- Do not use any emojis.
`;

export const example = [
  { "heading": "Case Study Analysis: The Downfall of Blockbuster", "level": 1 },
  { "heading": "Executive Summary", "level": 2, "content": "This analysis examines Blockbuster's failure to adapt to digital streaming and its ultimate bankruptcy, contrasting its rigid business model with Netflix's agile, subscription-based approach." },
  { "heading": "Problem Statement", "level": 2, "content": "> **Core Issue:** Blockbuster failed to adapt to the digital streaming revolution and underestimated the threat of mail-order and digital competitors." },
  { "heading": "Strategic Analysis", "level": 2, "content": "By relying heavily on late fees for revenue, Blockbuster alienated its customer base. Their delayed entry into digital streaming allowed competitors to secure market dominance. Furthermore, rejecting the offer to purchase Netflix for $50 million in 2000 highlighted a catastrophic failure in executive foresight." },
  { "heading": "Recommendations", "level": 2, "bulletItems": ["**Embrace** technological disruption rather than fighting it.", "**Pivot** business models early when consumer behavior shifts.", "**Diversify** revenue streams away from punitive customer models (e.g., late fees)."] }
];
export const instructions = `
- 🔴 CRITICAL: Structure the document as a business or academic case study analysis.
- Use Level 1 for the Case Study Title.
- Use Level 2 for Executive Summary, Problem Statement, Strategic Analysis, and Recommendations.
- Format the recommendations using bulletItems, bolding the core action verb.
- Do not use any emojis.
`;

export const example = [
  {
    "type": "heading",
    "level": 1,
    "text": "Case Study Analysis: The Downfall of Blockbuster"
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Executive Summary"
  },
  {
    "type": "paragraph",
    "text": "This analysis examines Blockbuster's failure to adapt to digital streaming and its ultimate bankruptcy, contrasting its rigid business model with Netflix's agile, subscription-based approach."
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Problem Statement"
  },
  {
    "type": "quote",
    "text": "**Core Issue:** Blockbuster failed to adapt to the digital streaming revolution and underestimated the threat of mail-order and digital competitors."
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Strategic Analysis"
  },
  {
    "type": "paragraph",
    "text": "By relying heavily on late fees for revenue, Blockbuster alienated its customer base. Their delayed entry into digital streaming allowed competitors to secure market dominance. Furthermore, rejecting the offer to purchase Netflix for $50 million in 2000 highlighted a catastrophic failure in executive foresight."
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Recommendations"
  },
  {
    "type": "bullet_list_item",
    "text": "**Embrace** technological disruption rather than fighting it."
  },
  {
    "type": "bullet_list_item",
    "text": "**Pivot** business models early when consumer behavior shifts."
  },
  {
    "type": "bullet_list_item",
    "text": "**Diversify** revenue streams away from punitive customer models (e.g., late fees)."
  }
];
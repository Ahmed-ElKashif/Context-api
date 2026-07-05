export const instructions = `
- 🔴 CRITICAL: Structure the document as a formal Business Case Study or Success Story.
- Use Level 1 for the main Title (e.g., "[Client Name] Case Study").
- Use Level 2 for the core narrative arc sections: The Challenge, The Solution, and The Results.
- Use Level 2 for the Client Overview.
- Use \`bulletItems\` to highlight specific, quantifiable metrics or key outcomes in the Results section.
- Incorporate blockquotes using Markdown (e.g., ">") for client testimonials.
- Maintain a persuasive, professional, and story-driven tone.
- Do not use any emojis.
`;

export const example = [
  {
    "type": "heading",
    "level": 1,
    "text": "Case Study: Modernizing Supply Chain Logistics for Globex Corp"
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Client Overview"
  },
  {
    "type": "bullet_list_item",
    "text": "Client:** Globex Corporation"
  },
  {
    "type": "bullet_list_item",
    "text": "**Industry:** Global Manufacturing & Logistics"
  },
  {
    "type": "bullet_list_item",
    "text": "Company Size:** 12,000+ Employees"
  },
  {
    "type": "bullet_list_item",
    "text": "**Location:** Headquarters in Berlin, Germany"
  },
  {
    "type": "heading",
    "level": 2,
    "text": "The Challenge"
  },
  {
    "type": "paragraph",
    "text": "Globex Corporation was struggling with an outdated, paper-based inventory management system. This legacy process caused significant delays in fulfillment, resulting in a 15% error rate in international shipments and skyrocketing warehouse operational costs.\n\nGlobex needed a centralized, real-time tracking solution that could integrate seamlessly with their existing SAP architecture."
  },
  {
    "type": "heading",
    "level": 2,
    "text": "The Solution"
  },
  {
    "type": "paragraph",
    "text": "Our team deployed the **OmniTrack Enterprise Platform**. The implementation occurred over a strict 90-day timeline and included:"
  },
  {
    "type": "bullet_list_item",
    "text": "Custom API integrations to sync real-time data with their legacy SAP databases."
  },
  {
    "type": "bullet_list_item",
    "text": "Deployment of IoT-enabled barcode scanners across 14 international warehouses."
  },
  {
    "type": "bullet_list_item",
    "text": "Acustomized executive dashboard providing predictive analytics on inventory shortages."
  },
  {
    "type": "heading",
    "level": 2,
    "text": "The Results"
  },
  {
    "type": "paragraph",
    "text": "Within six months of going live, Globex Corporation saw transformative improvements across their entire logistics pipeline:"
  },
  {
    "type": "bullet_list_item",
    "text": "**85% Reduction in Errors:** Shipment inaccuracies dropped from 15% to under 2%."
  },
  {
    "type": "bullet_list_item",
    "text": "**$2.4M Annual Savings:** Eliminated redundant manual data entry, saving thousands of labor hours."
  },
  {
    "type": "bullet_list_item",
    "text": "**30% Faster Fulfillment:** Average time from order placement to shipping was reduced by two full days."
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Client Testimonial"
  },
  {
    "type": "quote",
    "text": "\"Partnering with OmniTrack was the catalyst our operations desperately needed. The transition was flawless, and the real-time visibility into our global inventory has completely revolutionized how we do business.\"\n\n**— Hans Gruber, VP of Global Operations, Globex Corp**"
  }
];

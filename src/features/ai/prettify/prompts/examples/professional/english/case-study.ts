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
    "heading": "Case Study: Modernizing Supply Chain Logistics for Globex Corp",
    "level": 1
  },
  {
    "heading": "Client Overview",
    "level": 2,
    "bulletItems": [
      "**Client:** Globex Corporation",
      "**Industry:** Global Manufacturing & Logistics",
      "**Company Size:** 12,000+ Employees",
      "**Location:** Headquarters in Berlin, Germany"
    ]
  },
  {
    "heading": "The Challenge",
    "level": 2,
    "content": "Globex Corporation was struggling with an outdated, paper-based inventory management system. This legacy process caused significant delays in fulfillment, resulting in a 15% error rate in international shipments and skyrocketing warehouse operational costs.\n\nGlobex needed a centralized, real-time tracking solution that could integrate seamlessly with their existing SAP architecture."
  },
  {
    "heading": "The Solution",
    "level": 2,
    "content": "Our team deployed the **OmniTrack Enterprise Platform**. The implementation occurred over a strict 90-day timeline and included:"
  },
  {
    "bulletItems": [
      "Custom API integrations to sync real-time data with their legacy SAP databases.",
      "Deployment of IoT-enabled barcode scanners across 14 international warehouses.",
      "A customized executive dashboard providing predictive analytics on inventory shortages."
    ]
  },
  {
    "heading": "The Results",
    "level": 2,
    "content": "Within six months of going live, Globex Corporation saw transformative improvements across their entire logistics pipeline:"
  },
  {
    "bulletItems": [
      "**85% Reduction in Errors:** Shipment inaccuracies dropped from 15% to under 2%.",
      "**$2.4M Annual Savings:** Eliminated redundant manual data entry, saving thousands of labor hours.",
      "**30% Faster Fulfillment:** Average time from order placement to shipping was reduced by two full days."
    ]
  },
  {
    "heading": "Client Testimonial",
    "level": 2,
    "content": "> \"Partnering with OmniTrack was the catalyst our operations desperately needed. The transition was flawless, and the real-time visibility into our global inventory has completely revolutionized how we do business.\"\n> \n> **— Hans Gruber, VP of Global Operations, Globex Corp**"
  }
];

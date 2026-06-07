export const instructions = `
- 🔴 CRITICAL: Structure the document as a formal Marketing Campaign Brief.
- Use Level 1 for the Campaign Name.
- Use Level 2 for primary sections: "Executive Summary", "Target Audience", "Key Messaging", "Budget & Resources", and "Channels".
- Ensure demographic details and key messages are formatted cleanly using \`bulletItems\`.
- Use a Markdown table for the Budget Allocation.
- Do not use any emojis.
`;

export const example = [
  {
    "heading": "Summer 2027 'Stay Cool' Campaign",
    "level": 1
  },
  {
    "heading": "Executive Summary",
    "level": 2,
    "content": "This campaign aims to boost sales of our portable air conditioning units during the peak summer months by targeting young professionals living in urban heat islands.\n\n---"
  },
  {
    "heading": "Target Audience",
    "level": 2,
    "bulletItems": [
      "**Demographic:** Millennials and Gen Z (Ages 22-35).",
      "**Geography:** Major metropolitan areas (NYC, LA, Chicago).",
      "**Psychographics:** Value convenience, smart-home integration, and energy efficiency."
    ]
  },
  {
    "heading": "Key Messaging",
    "level": 2,
    "bulletItems": [
      "Beat the heat without breaking the bank.",
      "Smart cooling you can control from your commute.",
      "Whisper-quiet operation for small apartments."
    ]
  },
  {
    "heading": "Channels",
    "level": 2,
    "bulletItems": [
      "**Instagram/TikTok:** Influencer partnerships focused on apartment makeovers.",
      "**Spotify:** Targeted audio ads during podcasts about urban living.",
      "**Google Ads:** Search intent for 'best portable AC 2027'."
    ]
  },
  {
    "heading": "Budget Allocation",
    "level": 2,
    "content": "| Category | Allocation |\n| --- | --- |\n| Social Media | $150,000 |\n| Influencer Fees | $50,000 |\n| Search Ads | $100,000 |\n| **Total Estimated** | **$300,000** |"
  }
];


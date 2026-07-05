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
    "type": "heading",
    "level": 1,
    "text": "Summer 2027 'Stay Cool' Campaign"
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Executive Summary"
  },
  {
    "type": "paragraph",
    "text": "This campaign aims to boost sales of our portable air conditioning units during the peak summer months by targeting young professionals living in urban heat islands.\n\n---"
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Target Audience"
  },
  {
    "type": "bullet_list_item",
    "text": "Demographic:** Millennials and Gen Z (Ages 22-35)."
  },
  {
    "type": "bullet_list_item",
    "text": "Geography:** Major metropolitan areas (NYC, LA, Chicago)."
  },
  {
    "type": "bullet_list_item",
    "text": "**Psychographics:** Value convenience, smart-home integration, and energy efficiency."
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Key Messaging"
  },
  {
    "type": "bullet_list_item",
    "text": "Beat the heat without breaking the bank."
  },
  {
    "type": "bullet_list_item",
    "text": "Smart cooling you can control from your commute."
  },
  {
    "type": "bullet_list_item",
    "text": "Whisper-quiet operation for small apartments."
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Channels"
  },
  {
    "type": "bullet_list_item",
    "text": "**Instagram/TikTok:** Influencer partnerships focused on apartment makeovers."
  },
  {
    "type": "bullet_list_item",
    "text": "**Spotify:** Targeted audio ads during podcasts about urban living."
  },
  {
    "type": "bullet_list_item",
    "text": "Google Ads:** Search intent for 'best portable AC 2027'."
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Budget Allocation"
  },
  {
    "type": "table",
    "headers": [
      "Category",
      "Allocation"
    ],
    "rows": [
      [
        "Social Media",
        "$150,000"
      ],
      [
        "Influencer Fees",
        "$50,000"
      ],
      [
        "Search Ads",
        "$100,000"
      ],
      [
        "**Total Estimated**",
        "**$300,000**"
      ]
    ]
  }
];


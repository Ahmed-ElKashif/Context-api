export const instructions = `
- 🔴 CRITICAL: Structure the document as a categorical Packing List.
- Use Level 1 for the Trip Name or List Title.
- Use Level 2 for logical categories (e.g., "Clothing", "Toiletries", "Electronics", "Documents").
- Use \`numberedItems\` combined with markdown checkboxes (e.g., "[ ] Item") to create a functional checklist.
- Highlight crucial items (like passports or medications) using **bold** markdown.
- Do not use any emojis.
`;

export const example = [
  {
    "type": "heading",
    "level": 1,
    "text": "Packing List: 7-Day Trip to Japan"
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Documents & Essentials"
  },
  {
    "type": "numbered_list_item",
    "text": "[ ] **Passport (Check expiration date!)**"
  },
  {
    "type": "numbered_list_item",
    "text": "[ ] Flight Itinerary & Boarding Passes (Printed copies)."
  },
  {
    "type": "numbered_list_item",
    "text": "[ ] JR Pass Exchange Order."
  },
  {
    "type": "numbered_list_item",
    "text": "[ ] Travel Insurance Details."
  },
  {
    "type": "numbered_list_item",
    "text": "[ ] International Credit Cards and some exchanged Yen."
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Clothing"
  },
  {
    "type": "numbered_list_item",
    "text": "[ ] 7x T-shirts."
  },
  {
    "type": "numbered_list_item",
    "text": "[ ] 2x Jeans/Trousers."
  },
  {
    "type": "numbered_list_item",
    "text": "[ ] 1x Lightweight Rain Jacket."
  },
  {
    "type": "numbered_list_item",
    "text": "[ ] 8x Underwear and Pairs of Socks."
  },
  {
    "type": "numbered_list_item",
    "text": "[ ] **Comfortable Walking Shoes (Broken in)**."
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Toiletries"
  },
  {
    "type": "numbered_list_item",
    "text": "[ ] Toothbrush and Travel-sized Toothpaste."
  },
  {
    "type": "numbered_list_item",
    "text": "[ ] Deodorant."
  },
  {
    "type": "numbered_list_item",
    "text": "[ ] Sunscreen."
  },
  {
    "type": "numbered_list_item",
    "text": "[ ] **Prescription Medications (In original bottles)**."
  },
  {
    "type": "numbered_list_item",
    "text": "[ ] Basic First Aid (Band-Aids, Ibuprofen)."
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Electronics"
  },
  {
    "type": "numbered_list_item",
    "text": "[ ] Smartphone."
  },
  {
    "type": "numbered_list_item",
    "text": "[ ] Universal Power Adapter (Type A compatible)."
  },
  {
    "type": "numbered_list_item",
    "text": "[ ] High-capacity Power Bank."
  },
  {
    "type": "numbered_list_item",
    "text": "[ ] Charging cables for all devices."
  },
  {
    "type": "numbered_list_item",
    "text": "[ ] Noise-canceling headphones for the flight."
  }
];

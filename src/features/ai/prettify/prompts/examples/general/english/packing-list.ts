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
    "heading": "Packing List: 7-Day Trip to Japan",
    "level": 1
  },
  {
    "heading": "Documents & Essentials",
    "level": 2,
    "numberedItems": [
      "1. [ ] **Passport (Check expiration date!)**",
      "2. [ ] Flight Itinerary & Boarding Passes (Printed copies).",
      "3. [ ] JR Pass Exchange Order.",
      "4. [ ] Travel Insurance Details.",
      "5. [ ] International Credit Cards and some exchanged Yen."
    ]
  },
  {
    "heading": "Clothing",
    "level": 2,
    "numberedItems": [
      "1. [ ] 7x T-shirts.",
      "2. [ ] 2x Jeans/Trousers.",
      "3. [ ] 1x Lightweight Rain Jacket.",
      "4. [ ] 8x Underwear and Pairs of Socks.",
      "5. [ ] **Comfortable Walking Shoes (Broken in)**."
    ]
  },
  {
    "heading": "Toiletries",
    "level": 2,
    "numberedItems": [
      "1. [ ] Toothbrush and Travel-sized Toothpaste.",
      "2. [ ] Deodorant.",
      "3. [ ] Sunscreen.",
      "4. [ ] **Prescription Medications (In original bottles)**.",
      "5. [ ] Basic First Aid (Band-Aids, Ibuprofen)."
    ]
  },
  {
    "heading": "Electronics",
    "level": 2,
    "numberedItems": [
      "1. [ ] Smartphone.",
      "2. [ ] Universal Power Adapter (Type A compatible).",
      "3. [ ] High-capacity Power Bank.",
      "4. [ ] Charging cables for all devices.",
      "5. [ ] Noise-canceling headphones for the flight."
    ]
  }
];

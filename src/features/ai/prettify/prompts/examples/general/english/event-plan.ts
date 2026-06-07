export const instructions = `
- 🔴 CRITICAL: Structure the document as an Event Plan or Party Logistics document.
- Use Level 1 for the Event Name.
- Use Level 2 for primary sections like "Event Details", "Guest List", "Catering", "Timeline", and "Vendor Tasks".
- Extract times, locations, and vendor contacts into \`bulletItems\` using **bold**.
- Format the event timeline or run-of-show using \`numberedItems\`.
- Do not use any emojis.
`;

export const example = [
  {
    "heading": "Annual Corporate Summer Gala",
    "level": 1
  },
  {
    "heading": "Event Details",
    "level": 2,
    "bulletItems": [
      "**Date:** August 15, 2026",
      "**Time:** 6:00 PM - 11:00 PM",
      "**Venue:** Grand Plaza Hotel, Downtown",
      "**Dress Code:** Black Tie Optional",
      "**Estimated Headcount:** 250"
    ]
  },
  {
    "heading": "Run of Show (Timeline)",
    "level": 2,
    "content": "---\n",
    "numberedItems": [
      "1. **6:00 PM:** Doors open, cocktail hour begins.",
      "2. **7:15 PM:** Guests are seated in the main ballroom.",
      "3. **7:30 PM:** Welcome speech by the CEO.",
      "4. **7:45 PM:** Dinner service commences.",
      "5. **9:00 PM:** Live band starts, dance floor opens.",
      "6. **11:00 PM:** Event concludes."
    ]
  },
  {
    "heading": "Catering & Menu",
    "level": 2,
    "bulletItems": [
      "**Appetizers:** Mini crab cakes, bruschetta, vegan spring rolls.",
      "**Main Course:** Choice of Filet Mignon, Seared Salmon, or Mushroom Risotto.",
      "**Bar:** Open bar until 10:00 PM, premium spirits included."
    ]
  },
  {
    "heading": "Vendor Tasks",
    "level": 2,
    "bulletItems": [
      "**Florist:** Deliver 25 centerpieces by 3:00 PM.",
      "**AV Team:** Mic check for the CEO at 4:30 PM.",
      "**DJ/Band:** Load-in through the service elevator at 5:00 PM."
    ]
  }
];


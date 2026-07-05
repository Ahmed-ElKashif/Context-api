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
    "type": "heading",
    "level": 1,
    "text": "Annual Corporate Summer Gala"
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Event Details"
  },
  {
    "type": "bullet_list_item",
    "text": "Date:** August 15, 2026"
  },
  {
    "type": "bullet_list_item",
    "text": "**Time:** 6:00 PM - 11:00 PM"
  },
  {
    "type": "bullet_list_item",
    "text": "**Venue:** Grand Plaza Hotel, Downtown"
  },
  {
    "type": "bullet_list_item",
    "text": "Dress Code:** Black Tie Optional"
  },
  {
    "type": "bullet_list_item",
    "text": "Estimated Headcount:** 250"
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Run of Show (Timeline)"
  },
  {
    "type": "paragraph",
    "text": "---"
  },
  {
    "type": "numbered_list_item",
    "text": "**6:00 PM:** Doors open, cocktail hour begins."
  },
  {
    "type": "numbered_list_item",
    "text": "**7:15 PM:** Guests are seated in the main ballroom."
  },
  {
    "type": "numbered_list_item",
    "text": "**7:30 PM:** Welcome speech by the CEO."
  },
  {
    "type": "numbered_list_item",
    "text": "**7:45 PM:** Dinner service commences."
  },
  {
    "type": "numbered_list_item",
    "text": "**9:00 PM:** Live band starts, dance floor opens."
  },
  {
    "type": "numbered_list_item",
    "text": "**11:00 PM:** Event concludes."
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Catering & Menu"
  },
  {
    "type": "bullet_list_item",
    "text": "Appetizers:** Mini crab cakes, bruschetta, vegan spring rolls."
  },
  {
    "type": "bullet_list_item",
    "text": "**Main Course:** Choice of Filet Mignon, Seared Salmon, or Mushroom Risotto."
  },
  {
    "type": "bullet_list_item",
    "text": "Bar:** Open bar until 10:00 PM, premium spirits included."
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Vendor Tasks"
  },
  {
    "type": "bullet_list_item",
    "text": "Florist:** Deliver 25 centerpieces by 3:00 PM."
  },
  {
    "type": "mcq_option",
    "letter": "A",
    "text": "V Team:** Mic check for the CEO at 4:30 PM."
  },
  {
    "type": "mcq_option",
    "letter": "D",
    "text": "J/Band:** Load-in through the service elevator at 5:00 PM."
  }
];


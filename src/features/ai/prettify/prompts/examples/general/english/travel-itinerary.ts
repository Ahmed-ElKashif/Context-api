export const instructions = `
- 🔴 CRITICAL: Structure the document chronologically as a Travel Itinerary.
- Use Level 1 for the Trip Name or Destination.
- Use Level 2 for distinct Days (e.g., "Day 1: Arrival", "Day 2: City Tour").
- Use Level 3 for specific events within a day (e.g., Flights, Hotels, Activities).
- Group confirmation numbers, times, and locations using \`bulletItems\` and bold the keys.
- Do not use any emojis.
`;

export const example = [
  {
    "type": "heading",
    "level": 1,
    "text": "Tokyo Vacation Itinerary"
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Day 1: Arrival & Check-In (Oct 10)"
  },
  {
    "type": "heading",
    "level": 3,
    "text": "Flight: ANA Flight 105"
  },
  {
    "type": "bullet_list_item",
    "text": "Departure:** SFO at 11:30 AM"
  },
  {
    "type": "bullet_list_item",
    "text": "Arrival:** NRT at 2:00 PM (+1 day)"
  },
  {
    "type": "bullet_list_item",
    "text": "Confirmation:** XYZ987"
  },
  {
    "type": "bullet_list_item",
    "text": "**Seat:** 14A"
  },
  {
    "type": "heading",
    "level": 3,
    "text": "Hotel Check-In"
  },
  {
    "type": "bullet_list_item",
    "text": "**Hotel:** Shinjuku Granbell Hotel"
  },
  {
    "type": "bullet_list_item",
    "text": "Address:** 2-14-5 Kabukicho, Shinjuku City"
  },
  {
    "type": "bullet_list_item",
    "text": "Check-In Time:** 4:00 PM"
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Day 2: Exploring Shibuya & Harajuku (Oct 11)"
  },
  {
    "type": "paragraph",
    "text": "---"
  },
  {
    "type": "heading",
    "level": 3,
    "text": "Morning Activity"
  },
  {
    "type": "paragraph",
    "text": "Visit the **Meiji Shrine** and walk through **Yoyogi Park**."
  },
  {
    "type": "heading",
    "level": 3,
    "text": "Lunch Reservation"
  },
  {
    "type": "bullet_list_item",
    "text": "**Restaurant:** Ichiran Ramen Shibuya"
  },
  {
    "type": "bullet_list_item",
    "text": "**Time:** 1:00 PM"
  },
  {
    "type": "bullet_list_item",
    "text": "**Note:** Expect a line, no formal reservations taken."
  }
];


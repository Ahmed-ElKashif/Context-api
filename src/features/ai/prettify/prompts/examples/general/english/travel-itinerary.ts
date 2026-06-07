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
    "heading": "Tokyo Vacation Itinerary",
    "level": 1
  },
  {
    "heading": "Day 1: Arrival & Check-In (Oct 10)",
    "level": 2
  },
  {
    "heading": "Flight: ANA Flight 105",
    "level": 3,
    "bulletItems": [
      "**Departure:** SFO at 11:30 AM",
      "**Arrival:** NRT at 2:00 PM (+1 day)",
      "**Confirmation:** XYZ987",
      "**Seat:** 14A"
    ]
  },
  {
    "heading": "Hotel Check-In",
    "level": 3,
    "bulletItems": [
      "**Hotel:** Shinjuku Granbell Hotel",
      "**Address:** 2-14-5 Kabukicho, Shinjuku City",
      "**Check-In Time:** 4:00 PM"
    ]
  },
  {
    "heading": "Day 2: Exploring Shibuya & Harajuku (Oct 11)",
    "level": 2,
    "content": "---\n"
  },
  {
    "heading": "Morning Activity",
    "level": 3,
    "content": "Visit the **Meiji Shrine** and walk through **Yoyogi Park**."
  },
  {
    "heading": "Lunch Reservation",
    "level": 3,
    "bulletItems": [
      "**Restaurant:** Ichiran Ramen Shibuya",
      "**Time:** 1:00 PM",
      "**Note:** Expect a line, no formal reservations taken."
    ]
  }
];


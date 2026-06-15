export const instructions = `
- 🔴 CRITICAL: Structure the document as a personal Journal Entry or Diary.
- Use Level 1 for the Date or Entry Title.
- Use Level 2 for thematic sections (e.g., "Mood", "Highlights", "Reflections", "Gratitude").
- Use \`bulletItems\` for listing things like "What I am grateful for".
- Maintain a reflective, personal tone.
- Do not use any emojis.
`;

export const example = [
  {
    "heading": "Journal Entry: Sunday, May 14, 2026",
    "level": 1
  },
  {
    "heading": "Mood Check-In",
    "level": 2,
    "content": "**Current Mood:** Calm, slightly tired but accomplished."
  },
  {
    "heading": "Today's Highlights",
    "level": 2,
    "content": "Woke up early today before the rest of the house. The quiet of the morning is something I really need to prioritize more often. I made a large pot of coffee and spent an hour just reading on the porch. The weather was perfect—crisp and cool. \n\nLater in the afternoon, we finally tackled the backyard garden. Planting the tomatoes took longer than expected because the soil was so rocky, but it felt incredibly rewarding to work outside with my hands."
  },
  {
    "heading": "Reflections",
    "level": 2,
    "content": "I've been feeling a lot of anxiety about the upcoming project deadline at work. Writing it out makes it seem smaller. I need to remember that I can only control my own effort, not the external dependencies. I will try to break the project down into smaller, manageable tasks starting tomorrow morning so I don't feel overwhelmed."
  },
  {
    "heading": "Gratitude List",
    "level": 2,
    "content": "Three things I am grateful for today:"
  },
  {
    "bulletItems": [
      "The smell of fresh coffee in a quiet house.",
      "Having the physical health and energy to spend three hours gardening.",
      "A long phone call with my sister."
    ]
  }
];

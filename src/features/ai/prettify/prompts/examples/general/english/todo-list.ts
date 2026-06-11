export const instructions = `
- 🔴 CRITICAL: Structure the document as a daily or weekly To-Do List.
- Use Level 1 for the Title (e.g., "Weekly Tasks: Nov 1 - Nov 7").
- Use Level 2 to group tasks by priority, context (e.g., "Errands", "Work", "Home"), or day.
- Use \`numberedItems\` combined with markdown checkboxes (e.g., "[ ] Task" or "[x] Completed Task") to make it actionable.
- Do not use any emojis.
`;

export const example = [
  {
    "heading": "Weekend To-Do List: Spring Cleaning",
    "level": 1
  },
  {
    "heading": "High Priority (Saturday Morning)",
    "level": 2,
    "numberedItems": [
      "1. [ ] Drop off donations at the local thrift store.",
      "2. [x] Buy heavy-duty trash bags and cleaning supplies from Home Depot.",
      "3. [ ] Clean out the refrigerator and discard expired items.",
      "4. [ ] Vacuum the living room and hallway carpets."
    ]
  },
  {
    "heading": "Medium Priority (Saturday Afternoon)",
    "level": 2,
    "numberedItems": [
      "1. [ ] Organize the garage workbench.",
      "2. [ ] Sweep the driveway and front porch.",
      "3. [ ] Wash the exterior windows on the first floor."
    ]
  },
  {
    "heading": "Low Priority (Sunday)",
    "level": 2,
    "numberedItems": [
      "1. [ ] Sort through winter clothes and pack them in storage bins.",
      "2. [ ] Meal prep lunches for the upcoming work week.",
      "3. [ ] Water the indoor plants."
    ]
  },
  {
    "heading": "Reminders",
    "level": 2,
    "content": "> Do not forget to call the HVAC technician to schedule the annual AC maintenance before summer begins."
  }
];

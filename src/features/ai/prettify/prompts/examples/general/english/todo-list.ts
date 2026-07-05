export const instructions = `
- 🔴 CRITICAL: Structure the document as a daily or weekly To-Do List.
- Use Level 1 for the Title (e.g., "Weekly Tasks: Nov 1 - Nov 7").
- Use Level 2 to group tasks by priority, context (e.g., "Errands", "Work", "Home"), or day.
- Use \`numberedItems\` combined with markdown checkboxes (e.g., "[ ] Task" or "[x] Completed Task") to make it actionable.
- Do not use any emojis.
`;

export const example = [
  {
    "type": "heading",
    "level": 1,
    "text": "Weekend To-Do List: Spring Cleaning"
  },
  {
    "type": "heading",
    "level": 2,
    "text": "High Priority (Saturday Morning)"
  },
  {
    "type": "numbered_list_item",
    "text": "[ ] Drop off donations at the local thrift store."
  },
  {
    "type": "numbered_list_item",
    "text": "[x] Buy heavy-duty trash bags and cleaning supplies from Home Depot."
  },
  {
    "type": "numbered_list_item",
    "text": "[ ] Clean out the refrigerator and discard expired items."
  },
  {
    "type": "numbered_list_item",
    "text": "[ ] Vacuum the living room and hallway carpets."
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Medium Priority (Saturday Afternoon)"
  },
  {
    "type": "numbered_list_item",
    "text": "[ ] Organize the garage workbench."
  },
  {
    "type": "numbered_list_item",
    "text": "[ ] Sweep the driveway and front porch."
  },
  {
    "type": "numbered_list_item",
    "text": "[ ] Wash the exterior windows on the first floor."
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Low Priority (Sunday)"
  },
  {
    "type": "numbered_list_item",
    "text": "[ ] Sort through winter clothes and pack them in storage bins."
  },
  {
    "type": "numbered_list_item",
    "text": "[ ] Meal prep lunches for the upcoming work week."
  },
  {
    "type": "numbered_list_item",
    "text": "[ ] Water the indoor plants."
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Reminders"
  },
  {
    "type": "quote",
    "text": "Do not forget to call the HVAC technician to schedule the annual AC maintenance before summer begins."
  }
];

export const instructions = `
- 🔴 CRITICAL: Structure the document as debate preparation notes.
- Use Level 1 for the Resolution/Topic.
- Use Level 2 for Affirmative Arguments, Negative Arguments, and Rebuttals.
- Use bulletItems for listing points, with the core argument bolded.
- Do not use any emojis.
`;

export const example = [
  {
    "type": "heading",
    "level": 1,
    "text": "Resolution: Universal Basic Income Should Be Implemented Globally"
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Affirmative Arguments (Our Side)"
  },
  {
    "type": "bullet_list_item",
    "text": "**Poverty Alleviation**: Provides an absolute safety net, eliminating extreme poverty."
  },
  {
    "type": "bullet_list_item",
    "text": "Automation Defense**: Protects workers displaced by rapidly advancing AI and robotics."
  },
  {
    "type": "bullet_list_item",
    "text": "Economic Stimulus**: Lower-income individuals immediately spend UBI, boosting local economies via the multiplier effect."
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Anticipated Negative Arguments"
  },
  {
    "type": "bullet_list_item",
    "text": "**Inflation Risk**: Injecting massive amounts of cash will drive up the cost of basic goods."
  },
  {
    "type": "bullet_list_item",
    "text": "Disincentive to Work**: People will stop looking for employment if their basic needs are met."
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Rebuttals to Negative"
  },
  {
    "type": "quote",
    "text": "_\"If they argue it disincentivizes work...\"_\n\nCounter with data from the Finland UBI experiment, which showed no significant drop in employment but massive improvements in mental health and entrepreneurship."
  }
];
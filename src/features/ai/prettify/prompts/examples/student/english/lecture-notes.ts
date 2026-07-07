export const instructions = `
- 🔴 CRITICAL: Structure the document as class lecture notes.
- Use Level 1 for the Course and Date.
- Use Level 2 for Main Topics covered.
- Use Level 3 for Sub-topics or Key Formulas.
- Bold important terminology.
- Do not use any emojis.
`;

export const example = [
  {
    "type": "heading",
    "level": 1,
    "text": "Physics 201: Thermodynamics - Sept 28"
  },
  {
    "type": "heading",
    "level": 2,
    "text": "The First Law of Thermodynamics"
  },
  {
    "type": "paragraph",
    "text": "The fundamental principle that energy cannot be created or destroyed, only transformed."
  },
  {
    "type": "heading",
    "level": 3,
    "text": "Key Formula"
  },
  {
    "type": "paragraph",
    "text": "```math\nΔU = Q - W\n```\nWhere:\n- **ΔU** is the change in internal energy\n- **Q** is the heat added to the system\n- **W** is the work done BY the system"
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Isobaric vs. Isochoric Processes"
  },
  {
    "type": "bullet_list_item",
    "text": "**Isobaric**: Constant pressure. Work is done as volume changes (W = PΔV)."
  },
  {
    "type": "bullet_list_item",
    "text": "**Isochoric**: Constant volume. No work is done (W = 0)."
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Professor's Reminders"
  },
  {
    "type": "quote",
    "text": "Homework 3 is due next Tuesday. Read chapter 5 for Thursday's lecture on entropy."
  }
];
export const instructions = `
- 🔴 CRITICAL: Structure the document as class lecture notes.
- Use Level 1 for the Course and Date.
- Use Level 2 for Main Topics covered.
- Use Level 3 for Sub-topics or Key Formulas.
- Bold important terminology.
- Do not use any emojis.
`;

export const example = [
  { "heading": "Physics 201: Thermodynamics - Sept 28", "level": 1 },
  { "heading": "The First Law of Thermodynamics", "level": 2, "content": "The fundamental principle that energy cannot be created or destroyed, only transformed." },
  { "heading": "Key Formula", "level": 3, "content": "\`\`\`math\nΔU = Q - W\n\`\`\`\nWhere:\n- **ΔU** is the change in internal energy\n- **Q** is the heat added to the system\n- **W** is the work done BY the system" },
  { "heading": "Isobaric vs. Isochoric Processes", "level": 2, "bulletItems": ["**Isobaric**: Constant pressure. Work is done as volume changes (W = PΔV).", "**Isochoric**: Constant volume. No work is done (W = 0)."] },
  { "heading": "Professor's Reminders", "level": 2, "content": "> Homework 3 is due next Tuesday. Read chapter 5 for Thursday's lecture on entropy." }
];
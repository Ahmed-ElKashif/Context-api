export const instructions = `
- 🔴 CRITICAL: Structure the document as debate preparation notes.
- Use Level 1 for the Resolution/Topic.
- Use Level 2 for Affirmative Arguments, Negative Arguments, and Rebuttals.
- Use bulletItems for listing points, with the core argument bolded.
- Do not use any emojis.
`;

export const example = [
  { "heading": "Resolution: Universal Basic Income Should Be Implemented Globally", "level": 1 },
  { "heading": "Affirmative Arguments (Our Side)", "level": 2, "bulletItems": ["**Poverty Alleviation**: Provides an absolute safety net, eliminating extreme poverty.", "**Automation Defense**: Protects workers displaced by rapidly advancing AI and robotics.", "**Economic Stimulus**: Lower-income individuals immediately spend UBI, boosting local economies via the multiplier effect."] },
  { "heading": "Anticipated Negative Arguments", "level": 2, "bulletItems": ["**Inflation Risk**: Injecting massive amounts of cash will drive up the cost of basic goods.", "**Disincentive to Work**: People will stop looking for employment if their basic needs are met."] },
  { "heading": "Rebuttals to Negative", "level": 2, "content": "> _\"If they argue it disincentivizes work...\"_\n\nCounter with data from the Finland UBI experiment, which showed no significant drop in employment but massive improvements in mental health and entrepreneurship." }
];
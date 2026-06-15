export const instructions = `
- 🔴 CRITICAL: Structure the document as a presentation outline or slide deck notes.
- Use Level 1 for the Presentation Title.
- Use Level 2 for each Slide (e.g., Slide 1: Introduction).
- Use bulletItems for the visual contents of the slide, and blockquotes for the "Speaker Notes".
- Do not use any emojis.
`;

export const example = [
  { "heading": "Presentation: The Effects of Climate Change on Coral Reefs", "level": 1 },
  { "heading": "Slide 1: Title & Introduction", "level": 2, "bulletItems": ["**Visual:** High-resolution before-and-after photo of the Great Barrier Reef bleaching.", "**Text:** Title, Presenter Names, Date."] },
  { "heading": "Speaker Notes", "level": 3, "content": "> \"Welcome everyone. Today we are discussing a silent crisis happening beneath the waves. As you can see from this stark comparison, ocean acidification is rapidly accelerating coral bleaching.\"" },
  { "heading": "Slide 2: What is Ocean Acidification?", "level": 2, "bulletItems": ["**Graphic:** Flowchart of CO2 entering the ocean and creating carbonic acid.", "**Bullet:** Lowers ocean pH.", "**Bullet:** Dissolves calcium carbonate."] },
  { "heading": "Speaker Notes", "level": 3, "content": "> \"The chemistry is straightforward but devastating. When CO2 mixes with seawater, it creates carbonic acid. This literally dissolves the calcium carbonate structures that corals need to survive.\"" }
];
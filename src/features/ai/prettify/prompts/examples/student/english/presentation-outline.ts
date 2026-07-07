export const instructions = `
- 🔴 CRITICAL: Structure the document as a presentation outline or slide deck notes.
- Use Level 1 for the Presentation Title.
- Use Level 2 for each Slide (e.g., Slide 1: Introduction).
- Use bulletItems for the visual contents of the slide, and blockquotes for the "Speaker Notes".
- Do not use any emojis.
`;

export const example = [
  {
    "type": "heading",
    "level": 1,
    "text": "Presentation: The Effects of Climate Change on Coral Reefs"
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Slide 1: Title & Introduction"
  },
  {
    "type": "bullet_list_item",
    "text": "**Visual:** High-resolution before-and-after photo of the Great Barrier Reef bleaching."
  },
  {
    "type": "bullet_list_item",
    "text": "**Text:** Title, Presenter Names, Date."
  },
  {
    "type": "heading",
    "level": 3,
    "text": "Speaker Notes"
  },
  {
    "type": "quote",
    "text": "\"Welcome everyone. Today we are discussing a silent crisis happening beneath the waves. As you can see from this stark comparison, ocean acidification is rapidly accelerating coral bleaching.\""
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Slide 2: What is Ocean Acidification?"
  },
  {
    "type": "bullet_list_item",
    "text": "Graphic:** Flowchart of CO2 entering the ocean and creating carbonic acid."
  },
  {
    "type": "bullet_list_item",
    "text": "Bullet:** Lowers ocean pH."
  },
  {
    "type": "bullet_list_item",
    "text": "Bullet:** Dissolves calcium carbonate."
  },
  {
    "type": "heading",
    "level": 3,
    "text": "Speaker Notes"
  },
  {
    "type": "quote",
    "text": "\"The chemistry is straightforward but devastating. When CO2 mixes with seawater, it creates carbonic acid. This literally dissolves the calcium carbonate structures that corals need to survive.\""
  }
];
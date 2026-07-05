export const instructions = `
- 🔴 CRITICAL: Structure the document as a discussion board post or forum reply.
- Use Level 1 for the Thread Title.
- Use Level 2 to separate the Original Post and Replies, including the author's name.
- Use blockquotes (> ) to indicate text that a reply is directly quoting.
- Do not use any emojis.
`;

export const example = [
  {
    "type": "heading",
    "level": 1,
    "text": "Discussion Week 3: Ethics of Gene Editing"
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Original Post (by Sarah M.)"
  },
  {
    "type": "paragraph",
    "text": "I believe that CRISPR technology should be heavily regulated globally. While curing genetic diseases is a noble goal, the potential for 'designer babies' creates a massive ethical slippery slope. If only the wealthy can afford genetic enhancements, we will create an irreversible biological class divide."
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Reply (by John D.)"
  },
  {
    "type": "quote",
    "text": "_\"If only the wealthy can afford genetic enhancements, we will create an irreversible biological class divide.\"_\n\nHi Sarah, I completely agree with your concern about the class divide. However, who gets to decide the regulations? If one country bans it, research will simply move to countries with looser laws, making it harder to control globally. A blanket ban might push the science underground."
  }
];
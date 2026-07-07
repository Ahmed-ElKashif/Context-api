export const instructions = `
- 🔴 CRITICAL: Structure the document as a formal software Changelog or Release Note.
- Use Level 1 for the Version Number and Release Date.
- Use Level 2 for the primary categories: "Features", "Bug Fixes", "Breaking Changes", and "Deprecated".
- Use \`bulletItems\` to list the specific changes under each category, bolding the component name.
- If a category is not present in the raw text, omit it entirely.
- Do not use any emojis.
`;

export const example = [
  {
    "type": "heading",
    "level": 1,
    "text": "Release v2.4.0 - June 5, 2026"
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Overview"
  },
  {
    "type": "paragraph",
    "text": "This release introduces the new AI Prettify feature and resolves several critical security vulnerabilities.\n\n---"
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Features"
  },
  {
    "type": "mcq_option",
    "letter": "A",
    "text": "I Prettify:** Added 10 new document templates for enhanced extraction."
  },
  {
    "type": "bullet_list_item",
    "text": "Export:** Added support for exporting documents directly to PDF format."
  },
  {
    "type": "bullet_list_item",
    "text": "Dark Mode:** Implemented a system-wide dark mode toggle in user settings."
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Bug Fixes"
  },
  {
    "type": "bullet_list_item",
    "text": "Fixed an issue where ordered lists rendered with duplicate numbers on the frontend."
  },
  {
    "type": "bullet_list_item",
    "text": "Resolved a memory leak in the Document Preview service caused by unclosed streams."
  },
  {
    "type": "bullet_list_item",
    "text": "Patched a cross-site scripting (XSS) vulnerability in the user profile bio field."
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Breaking Changes"
  },
  {
    "type": "bullet_list_item",
    "text": "The `/api/v1/documents` endpoint has been deprecated and completely removed. Clients must migrate to `/api/v2/documents`."
  }
];


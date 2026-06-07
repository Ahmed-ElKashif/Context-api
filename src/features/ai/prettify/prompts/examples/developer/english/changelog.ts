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
    "heading": "Release v2.4.0 - June 5, 2026",
    "level": 1
  },
  {
    "heading": "Overview",
    "level": 2,
    "content": "This release introduces the new AI Prettify feature and resolves several critical security vulnerabilities.\n\n---"
  },
  {
    "heading": "Features",
    "level": 2,
    "bulletItems": [
      "**AI Prettify:** Added 10 new document templates for enhanced extraction.",
      "**Export:** Added support for exporting documents directly to PDF format.",
      "**Dark Mode:** Implemented a system-wide dark mode toggle in user settings."
    ]
  },
  {
    "heading": "Bug Fixes",
    "level": 2,
    "bulletItems": [
      "Fixed an issue where ordered lists rendered with duplicate numbers on the frontend.",
      "Resolved a memory leak in the Document Preview service caused by unclosed streams.",
      "Patched a cross-site scripting (XSS) vulnerability in the user profile bio field."
    ]
  },
  {
    "heading": "Breaking Changes",
    "level": 2,
    "bulletItems": [
      "The \`/api/v1/documents\` endpoint has been deprecated and completely removed. Clients must migrate to \`/api/v2/documents\`."
    ]
  }
];


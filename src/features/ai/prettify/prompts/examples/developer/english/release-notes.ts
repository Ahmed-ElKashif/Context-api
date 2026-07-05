export const instructions = `
- 🔴 CRITICAL: Structure the document as Release Notes.
- Use Level 1 for the Version/Release title.
- Use Level 2 for "New Features", "Bug Fixes", and "Breaking Changes".
- Use bulletItems for the lists.
- Do NOT use emojis.
`;

export const example = [
  {
    "type": "heading",
    "level": 1,
    "text": "Release Notes: v4.2.0 (The 'Speed' Update)"
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Overview"
  },
  {
    "type": "paragraph",
    "text": "This release focuses heavily on performance optimizations and introduces the highly requested Dark Mode feature. We've also resolved several long-standing rendering bugs on mobile Safari."
  },
  {
    "type": "heading",
    "level": 2,
    "text": "🚀 New Features"
  },
  {
    "type": "bullet_list_item",
    "text": "Dark Mode:** A complete overhaul of our design system. Toggle it in the User Settings."
  },
  {
    "type": "bullet_list_item",
    "text": "Bulk Export:** Enterprise users can now export analytics data directly to CSV format."
  },
  {
    "type": "bullet_list_item",
    "text": "**WebSockets:** Real-time presence indicators are now live in the collaboration documents."
  },
  {
    "type": "heading",
    "level": 2,
    "text": "🐛 Bug Fixes"
  },
  {
    "type": "bullet_list_item",
    "text": "Fixed an issue where the navigation sidebar would overlap content on iPad screens."
  },
  {
    "type": "bullet_list_item",
    "text": "Resolved a memory leak in the video player component that caused crashes after 2 hours of playback."
  },
  {
    "type": "bullet_list_item",
    "text": "Corrected the timezone offset calculation for users in the AEST region."
  },
  {
    "type": "heading",
    "level": 2,
    "text": "⚠️ Breaking Changes"
  },
  {
    "type": "paragraph",
    "text": "The legacy `/v1/users` API endpoint has been completely removed. All integrations must migrate to the `/v2/users` endpoint which utilizes pagination."
  }
];
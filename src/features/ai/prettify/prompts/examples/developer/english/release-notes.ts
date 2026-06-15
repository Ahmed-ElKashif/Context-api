export const instructions = `
- 🔴 CRITICAL: Structure the document as Release Notes.
- Use Level 1 for the Version/Release title.
- Use Level 2 for "New Features", "Bug Fixes", and "Breaking Changes".
- Use bulletItems for the lists.
- Do NOT use emojis.
`;

export const example = [
  { "heading": "Release Notes: v4.2.0 (The 'Speed' Update)", "level": 1 },
  { "heading": "Overview", "level": 2, "content": "This release focuses heavily on performance optimizations and introduces the highly requested Dark Mode feature. We've also resolved several long-standing rendering bugs on mobile Safari." },
  { "heading": "🚀 New Features", "level": 2, "bulletItems": ["**Dark Mode:** A complete overhaul of our design system. Toggle it in the User Settings.", "**Bulk Export:** Enterprise users can now export analytics data directly to CSV format.", "**WebSockets:** Real-time presence indicators are now live in the collaboration documents."] },
  { "heading": "🐛 Bug Fixes", "level": 2, "bulletItems": ["Fixed an issue where the navigation sidebar would overlap content on iPad screens.", "Resolved a memory leak in the video player component that caused crashes after 2 hours of playback.", "Corrected the timezone offset calculation for users in the AEST region."] },
  { "heading": "⚠️ Breaking Changes", "level": 2, "content": "The legacy `/v1/users` API endpoint has been completely removed. All integrations must migrate to the `/v2/users` endpoint which utilizes pagination." }
];
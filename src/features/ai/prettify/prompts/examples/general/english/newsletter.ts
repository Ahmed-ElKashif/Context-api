export const instructions = `
- 🔴 CRITICAL: Structure the document as a Community or Personal Newsletter.
- Use Level 1 for the Newsletter Name and Issue Number/Date.
- Use Level 2 for individual articles, updates, or sections.
- Use \`bulletItems\` for quick hits, links, or upcoming events.
- Maintain a conversational, engaging, broadcast-style tone.
- Do not use any emojis.
`;

export const example = [
  {
    "type": "heading",
    "level": 1,
    "text": "The Weekly Developer Digest - Issue #42"
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Welcome Back!"
  },
  {
    "type": "paragraph",
    "text": "Hello everyone, and welcome back to the Digest! It has been a massive week in the frontend ecosystem. We have a lot of ground to cover, including a major framework update, some excellent community tutorials, and a deep dive into state machines.\n\n---"
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Feature Article: The Rise of Signals"
  },
  {
    "type": "paragraph",
    "text": "If you have been on developer social media lately, you have probably heard the term 'Signals' thrown around. Frameworks are rapidly adopting this pattern for fine-grained reactivity. Unlike traditional virtual DOM diffing, Signals allow the framework to know exactly which component relies on which piece of state, triggering updates only where absolutely necessary."
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Quick Links & Tutorials"
  },
  {
    "type": "paragraph",
    "text": "Here is what caught our eye this week:"
  },
  {
    "type": "mcq_option",
    "letter": "C",
    "text": "SS Container Queries in Production:** A fantastic guide on how to migrate away from media queries for truly modular components."
  },
  {
    "type": "bullet_list_item",
    "text": "**Optimizing PostgreSQL for Read-Heavy Workloads:** Essential reading if your database is struggling under analytics queries."
  },
  {
    "type": "bullet_list_item",
    "text": "**The 10x Developer Myth:** A thoughtful essay on why empathy and communication matter more than raw typing speed."
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Upcoming Community Events"
  },
  {
    "type": "bullet_list_item",
    "text": "**React Global Summit (Virtual):** November 12th - 14th."
  },
  {
    "type": "bullet_list_item",
    "text": "**Local Hackathon - Seattle:** November 20th at the downtown library."
  },
  {
    "type": "bullet_list_item",
    "text": "**Open Source Contributor Day:** December 1st (Online)."
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Housekeeping"
  },
  {
    "type": "quote",
    "text": "Thank you for reading! If you enjoyed this issue, please consider forwarding it to a colleague. \n\n*To unsubscribe, click the link at the bottom of this email.*"
  }
];

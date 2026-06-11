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
    "heading": "The Weekly Developer Digest - Issue #42",
    "level": 1
  },
  {
    "heading": "Welcome Back!",
    "level": 2,
    "content": "Hello everyone, and welcome back to the Digest! It has been a massive week in the frontend ecosystem. We have a lot of ground to cover, including a major framework update, some excellent community tutorials, and a deep dive into state machines.\n\n---"
  },
  {
    "heading": "Feature Article: The Rise of Signals",
    "level": 2,
    "content": "If you have been on developer social media lately, you have probably heard the term 'Signals' thrown around. Frameworks are rapidly adopting this pattern for fine-grained reactivity. Unlike traditional virtual DOM diffing, Signals allow the framework to know exactly which component relies on which piece of state, triggering updates only where absolutely necessary."
  },
  {
    "heading": "Quick Links & Tutorials",
    "level": 2,
    "content": "Here is what caught our eye this week:"
  },
  {
    "bulletItems": [
      "**CSS Container Queries in Production:** A fantastic guide on how to migrate away from media queries for truly modular components.",
      "**Optimizing PostgreSQL for Read-Heavy Workloads:** Essential reading if your database is struggling under analytics queries.",
      "**The 10x Developer Myth:** A thoughtful essay on why empathy and communication matter more than raw typing speed."
    ]
  },
  {
    "heading": "Upcoming Community Events",
    "level": 2,
    "bulletItems": [
      "**React Global Summit (Virtual):** November 12th - 14th.",
      "**Local Hackathon - Seattle:** November 20th at the downtown library.",
      "**Open Source Contributor Day:** December 1st (Online)."
    ]
  },
  {
    "heading": "Housekeeping",
    "level": 2,
    "content": "> Thank you for reading! If you enjoyed this issue, please consider forwarding it to a colleague. \n> \n> *To unsubscribe, click the link at the bottom of this email.*"
  }
];

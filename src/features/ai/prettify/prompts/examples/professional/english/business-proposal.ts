export const instructions = `
- 🔴 CRITICAL: Structure the document as a formal business proposal or project plan.
- Use Level 1 for the Proposal Title or Project Name.
- Use Level 2 for major sections like Executive Summary, Objectives, Scope of Work, Deliverables, Timeline, and Budget.
- Use Level 3 for sub-sections or specific phases.
- Ensure monetary values and timelines are strictly preserved.
- When listing deliverables, use \`bulletItems\`.
- Use a Markdown table for the Estimated Budget.
- Do not use any emojis.
`;

export const example = [
  {
    "heading": "Project Alpha: E-Commerce Platform Overhaul",
    "level": 1
  },
  {
    "heading": "Executive Summary",
    "level": 2,
    "content": "This proposal outlines the strategy, timeline, and budget required to overhaul the existing e-commerce platform to improve conversion rates and mobile responsiveness.\n\n---"
  },
  {
    "heading": "Project Objectives",
    "level": 2,
    "bulletItems": [
      "Increase mobile conversion rate by 25%.",
      "Decrease page load time to under 2 seconds.",
      "Implement a unified checkout experience."
    ]
  },
  {
    "heading": "Scope of Work",
    "level": 2,
    "content": "The project will encompass frontend redesign, backend API optimization, and database migration."
  },
  {
    "heading": "Phase 1: Design",
    "level": 3,
    "content": "Creation of wireframes, UI/UX mockups, and interactive prototypes."
  },
  {
    "heading": "Timeline & Milestones",
    "level": 2,
    "numberedItems": [
      "1. Month 1: Requirements gathering and design approval.",
      "2. Month 2-3: Frontend and backend development.",
      "3. Month 4: Quality assurance, user acceptance testing, and launch."
    ]
  },
  {
    "heading": "Estimated Budget",
    "level": 2,
    "content": "| Item | Cost |\n| --- | --- |\n| Design | $15,000 |\n| Development | $45,000 |\n| Testing & Deployment | $10,000 |\n| **Total** | **$70,000** |"
  }
];


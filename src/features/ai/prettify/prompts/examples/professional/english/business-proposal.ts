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
    "type": "heading",
    "level": 1,
    "text": "Project Alpha: E-Commerce Platform Overhaul"
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Executive Summary"
  },
  {
    "type": "paragraph",
    "text": "This proposal outlines the strategy, timeline, and budget required to overhaul the existing e-commerce platform to improve conversion rates and mobile responsiveness.\n\n---"
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Project Objectives"
  },
  {
    "type": "bullet_list_item",
    "text": "Increase mobile conversion rate by 25%."
  },
  {
    "type": "bullet_list_item",
    "text": "Decrease page load time to under 2 seconds."
  },
  {
    "type": "bullet_list_item",
    "text": "Implement a unified checkout experience."
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Scope of Work"
  },
  {
    "type": "paragraph",
    "text": "The project will encompass frontend redesign, backend API optimization, and database migration."
  },
  {
    "type": "heading",
    "level": 3,
    "text": "Phase 1: Design"
  },
  {
    "type": "paragraph",
    "text": "Creation of wireframes, UI/UX mockups, and interactive prototypes."
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Timeline & Milestones"
  },
  {
    "type": "numbered_list_item",
    "text": "Month 1: Requirements gathering and design approval."
  },
  {
    "type": "numbered_list_item",
    "text": "Month 2-3: Frontend and backend development."
  },
  {
    "type": "numbered_list_item",
    "text": "Month 4: Quality assurance, user acceptance testing, and launch."
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Estimated Budget"
  },
  {
    "type": "table",
    "headers": [
      "Item",
      "Cost"
    ],
    "rows": [
      [
        "Design",
        "$15,000"
      ],
      [
        "Development",
        "$45,000"
      ],
      [
        "Testing & Deployment",
        "$10,000"
      ],
      [
        "**Total**",
        "**$70,000**"
      ]
    ]
  }
];


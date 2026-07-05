export const instructions = `
You are formatting a Project Roadmap or Sprint Plan.
- Structure the document chronologically or by phases (e.g., "Phase 1", "Q3 2026", "Sprint 42").
- Use markdown tables to present timelines, resources, or budget allocations.
- Clearly differentiate between 'Milestones', 'Deliverables', and 'Dependencies'.
- Use bold text for key dates and critical path items.
`

export const example = [
  {
    "type": "heading",
    "level": 1,
    "text": "Q3-Q4 Product Roadmap"
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Executive Summary"
  },
  {
    "type": "paragraph",
    "text": "This roadmap outlines the strategic milestones for the core platform over the next two quarters, focusing on scalability and the new AI integration features."
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Phase 1: Infrastructure Upgrade"
  },
  {
    "type": "paragraph",
    "text": "**Timeline**: July 1 - August 15\nThe primary objective is to migrate legacy databases to the new cloud cluster to support upcoming AI workloads."
  },
  {
    "type": "bullet_list_item",
    "text": "**Milestone 1**: Complete data replication (Target: July 20)"
  },
  {
    "type": "bullet_list_item",
    "text": "**Milestone 2**: Cutover to new cluster with zero downtime (Target: August 10)"
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Phase 2: AI Prettify Module"
  },
  {
    "type": "paragraph",
    "text": "**Timeline**: September 1 - November 30"
  },
  {
    "type": "table",
    "headers": ["Deliverable", "Owner", "Status", "Due Date"],
    "rows": [
      ["Document Classifier", "AI Team", "In Progress", "Sep 15"],
      ["Aesthetic Markdown Agent", "UX/AI Team", "Pending", "Oct 10"],
      ["Multi-Language Support", "Core Team", "Pending", "Nov 20"]
    ]
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Risks & Dependencies"
  },
  {
    "type": "quote",
    "text": "**Warning**: The AI Prettify Module is strictly dependent on the successful completion of the infrastructure upgrade. Any delay in Phase 1 will cascade into Phase 2."
  }
];

export const instructions = `
You are formatting a Project Roadmap or Sprint Plan.
- Structure the document chronologically or by phases (e.g., "Phase 1", "Q3 2026", "Sprint 42").
- Use markdown tables to present timelines, resources, or budget allocations.
- Clearly differentiate between 'Milestones', 'Deliverables', and 'Dependencies'.
- Use bold text for key dates and critical path items.
`

export const example = {
  "title": "Q3-Q4 Product Roadmap",
  "sections": [
    {
      "title": "Executive Summary",
      "level": 1,
      "content": "This roadmap outlines the strategic milestones for the core platform over the next two quarters, focusing on scalability and the new AI integration features."
    },
    {
      "title": "Phase 1: Infrastructure Upgrade",
      "level": 1,
      "content": "**Timeline**: July 1 - August 15\nThe primary objective is to migrate legacy databases to the new cloud cluster to support upcoming AI workloads.",
      "bulletItems": [
        "**Milestone 1**: Complete data replication (Target: July 20)",
        "**Milestone 2**: Cutover to new cluster with zero downtime (Target: August 10)"
      ]
    },
    {
      "title": "Phase 2: AI Prettify Module",
      "level": 1,
      "content": "**Timeline**: September 1 - November 30\n\n| Deliverable | Owner | Status | Due Date |\n| :--- | :--- | :--- | :--- |\n| Document Classifier | AI Team | In Progress | Sep 15 |\n| Aesthetic Markdown Agent | UX/AI Team | Pending | Oct 10 |\n| Multi-Language Support | Core Team | Pending | Nov 20 |"
    },
    {
      "title": "Risks & Dependencies",
      "level": 1,
      "content": "> **Warning**: The AI Prettify Module is strictly dependent on the successful completion of the infrastructure upgrade. Any delay in Phase 1 will cascade into Phase 2."
    }
  ]
}

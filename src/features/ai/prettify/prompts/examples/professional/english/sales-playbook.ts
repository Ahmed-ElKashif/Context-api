export const instructions = `
- 🔴 CRITICAL: Structure the document as a formal Sales Playbook or Strategy Guide.
- Use Level 1 for the Playbook Title.
- Use Level 2 for major sections like Target Persona, Value Proposition, Qualifying Questions, and Objection Handling.
- Use \`bulletItems\` to list pain points, features, or responses.
- Keep the tone persuasive, energetic, and highly structured.
- Do not use any emojis.
`;

export const example = [
  {
    "type": "heading",
    "level": 1,
    "text": "Sales Playbook: Enterprise Cybersecurity Suite"
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Target Buyer Persona"
  },
  {
    "type": "bullet_list_item",
    "text": "**Title:** Chief Information Security Officer (CISO) / VP of IT"
  },
  {
    "type": "bullet_list_item",
    "text": "Company Size:** 500 - 5,000 employees"
  },
  {
    "type": "bullet_list_item",
    "text": "**Industry:** Finance, Healthcare, and E-Commerce"
  },
  {
    "type": "bullet_list_item",
    "text": "**Key Pain Points:** High volume of false-positive alerts, lack of centralized visibility, fear of ransomware attacks."
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Core Value Proposition"
  },
  {
    "type": "paragraph",
    "text": "Our Enterprise Suite consolidates disjointed security tools into a single, AI-driven pane of glass, reducing alert fatigue by 60% and cutting incident response time from hours to minutes.\n\n---"
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Discovery & Qualifying Questions"
  },
  {
    "type": "numbered_list_item",
    "text": "How many different security vendors are you currently managing?"
  },
  {
    "type": "numbered_list_item",
    "text": "What is your team's average time to investigate and remediate a critical alert?"
  },
  {
    "type": "numbered_list_item",
    "text": "How did the recent shift to remote work impact your endpoint visibility?"
  },
  {
    "type": "numbered_list_item",
    "text": "Are you facing pressure from the board regarding compliance audits (e.g., HIPAA, SOC2)?"
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Handling Common Objections"
  },
  {
    "type": "paragraph",
    "text": "Use these proven talk-tracks when prospects raise concerns during the pitch:"
  },
  {
    "type": "heading",
    "level": 3,
    "text": "Objection 1: 'It is too expensive.'"
  },
  {
    "type": "bullet_list_item",
    "text": "Acknowledge:** 'I completely understand that budget is a priority.'"
  },
  {
    "type": "bullet_list_item",
    "text": "**Refocus:** 'Most of our clients actually found that by consolidating their legacy tools into our platform, they saved an average of 22% on licensing fees alone.'"
  },
  {
    "type": "bullet_list_item",
    "text": "Action:** Offer a customized ROI calculation."
  },
  {
    "type": "heading",
    "level": 3,
    "text": "Objection 2: 'Implementation will take too long.'"
  },
  {
    "type": "bullet_list_item",
    "text": "Acknowledge:** 'Migrating security platforms can definitely be disruptive.'"
  },
  {
    "type": "bullet_list_item",
    "text": "**Refocus:** 'Because our solution is agentless and integrates via API, our average deployment time is under 14 days with zero downtime.'"
  },
  {
    "type": "bullet_list_item",
    "text": "Action:** Share the 'Quick-Start Implementation Guide'."
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Closing Next Steps"
  },
  {
    "type": "paragraph",
    "text": "Always push for a 'Proof of Value' (POV) deployment as the primary call to action if the prospect qualifies during discovery."
  }
];

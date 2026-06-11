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
    "heading": "Sales Playbook: Enterprise Cybersecurity Suite",
    "level": 1
  },
  {
    "heading": "Target Buyer Persona",
    "level": 2,
    "bulletItems": [
      "**Title:** Chief Information Security Officer (CISO) / VP of IT",
      "**Company Size:** 500 - 5,000 employees",
      "**Industry:** Finance, Healthcare, and E-Commerce",
      "**Key Pain Points:** High volume of false-positive alerts, lack of centralized visibility, fear of ransomware attacks."
    ]
  },
  {
    "heading": "Core Value Proposition",
    "level": 2,
    "content": "Our Enterprise Suite consolidates disjointed security tools into a single, AI-driven pane of glass, reducing alert fatigue by 60% and cutting incident response time from hours to minutes.\n\n---"
  },
  {
    "heading": "Discovery & Qualifying Questions",
    "level": 2,
    "numberedItems": [
      "1. How many different security vendors are you currently managing?",
      "2. What is your team's average time to investigate and remediate a critical alert?",
      "3. How did the recent shift to remote work impact your endpoint visibility?",
      "4. Are you facing pressure from the board regarding compliance audits (e.g., HIPAA, SOC2)?"
    ]
  },
  {
    "heading": "Handling Common Objections",
    "level": 2,
    "content": "Use these proven talk-tracks when prospects raise concerns during the pitch:"
  },
  {
    "heading": "Objection 1: 'It is too expensive.'",
    "level": 3,
    "bulletItems": [
      "**Acknowledge:** 'I completely understand that budget is a priority.'",
      "**Refocus:** 'Most of our clients actually found that by consolidating their legacy tools into our platform, they saved an average of 22% on licensing fees alone.'",
      "**Action:** Offer a customized ROI calculation."
    ]
  },
  {
    "heading": "Objection 2: 'Implementation will take too long.'",
    "level": 3,
    "bulletItems": [
      "**Acknowledge:** 'Migrating security platforms can definitely be disruptive.'",
      "**Refocus:** 'Because our solution is agentless and integrates via API, our average deployment time is under 14 days with zero downtime.'",
      "**Action:** Share the 'Quick-Start Implementation Guide'."
    ]
  },
  {
    "heading": "Closing Next Steps",
    "level": 2,
    "content": "Always push for a 'Proof of Value' (POV) deployment as the primary call to action if the prospect qualifies during discovery."
  }
];

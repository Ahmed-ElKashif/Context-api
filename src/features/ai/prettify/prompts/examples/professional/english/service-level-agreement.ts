export const instructions = `
- 🔴 CRITICAL: Structure the document as a formal Service Level Agreement (SLA).
- Use Level 1 for the SLA Title.
- Use Level 2 for major sections like Parties, Scope of Services, Performance Metrics, Escalation Matrix, and Penalties.
- Use a Markdown table to present the Performance Metrics (e.g., Uptime, Response Time).
- Use \`bulletItems\` to list conditions or service exclusions clearly.
- Maintain a strictly legal and operational tone.
- Do not use any emojis.
`;

export const example = [
  {
    "heading": "Service Level Agreement (SLA): Managed IT Hosting",
    "level": 1
  },
  {
    "heading": "1. Agreement Overview",
    "level": 2,
    "content": "This Service Level Agreement represents a mutual understanding between **Apex Cloud Solutions (Provider)** and **FinTech Global (Client)** for the provisioning of managed IT hosting services.\n\n---"
  },
  {
    "heading": "2. Scope of Services",
    "level": 2,
    "bulletItems": [
      "24/7 Server monitoring and automated failover.",
      "Daily incremental data backups and weekly full backups.",
      "Dedicated helpdesk support available from 8:00 AM to 6:00 PM EST."
    ]
  },
  {
    "heading": "3. Performance Metrics",
    "level": 2,
    "content": "| Service Metric | Target Level | Measurement Period |\n| --- | --- | --- |\n| Network Uptime | **99.99%** | Monthly |\n| Severity 1 Response Time | **< 15 Minutes** | 24/7 |\n| Severity 2 Response Time | **< 4 Hours** | Business Hours |\n| Backup Restoration | **< 2 Hours** | Per Incident |"
  },
  {
    "heading": "4. Service Exclusions",
    "level": 2,
    "content": "The Provider is not responsible for downtime resulting from:"
  },
  {
    "bulletItems": [
      "Scheduled maintenance windows (notified 48 hours in advance).",
      "Force majeure events (e.g., natural disasters, widespread ISP outages).",
      "Malicious actions resulting from compromised Client credentials."
    ]
  },
  {
    "heading": "5. Escalation Matrix",
    "level": 2,
    "numberedItems": [
      "1. **Tier 1 Support:** Standard helpdesk ticketing system.",
      "2. **Tier 2 Engineering:** Triggered if ticket remains unresolved for 4 hours.",
      "3. **Account Manager:** Triggered if Severity 1 issue persists beyond 2 hours."
    ]
  },
  {
    "heading": "6. Service Credits & Penalties",
    "level": 2,
    "content": "If the Provider fails to meet the 99.99% Network Uptime target in a given month, the Client is entitled to a Service Credit equal to **10% of the monthly billing cycle** for every 0.1% drop below the target, capped at 50% of the total monthly fee."
  }
];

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
    "type": "heading",
    "level": 1,
    "text": "Service Level Agreement (SLA): Managed IT Hosting"
  },
  {
    "type": "heading",
    "level": 2,
    "text": "1. Agreement Overview"
  },
  {
    "type": "paragraph",
    "text": "This Service Level Agreement represents a mutual understanding between **Apex Cloud Solutions (Provider)** and **FinTech Global (Client)** for the provisioning of managed IT hosting services.\n\n---"
  },
  {
    "type": "heading",
    "level": 2,
    "text": "2. Scope of Services"
  },
  {
    "type": "bullet_list_item",
    "text": "24/7 Server monitoring and automated failover."
  },
  {
    "type": "bullet_list_item",
    "text": "Daily incremental data backups and weekly full backups."
  },
  {
    "type": "bullet_list_item",
    "text": "Dedicated helpdesk support available from 8:00 AM to 6:00 PM EST."
  },
  {
    "type": "heading",
    "level": 2,
    "text": "3. Performance Metrics"
  },
  {
    "type": "table",
    "headers": [
      "Service Metric",
      "Target Level",
      "Measurement Period"
    ],
    "rows": [
      [
        "Network Uptime",
        "**99.99%**",
        "Monthly"
      ],
      [
        "Severity 1 Response Time",
        "**< 15 Minutes**",
        "24/7"
      ],
      [
        "Severity 2 Response Time",
        "**< 4 Hours**",
        "Business Hours"
      ],
      [
        "Backup Restoration",
        "**< 2 Hours**",
        "Per Incident"
      ]
    ]
  },
  {
    "type": "heading",
    "level": 2,
    "text": "4. Service Exclusions"
  },
  {
    "type": "paragraph",
    "text": "The Provider is not responsible for downtime resulting from:"
  },
  {
    "type": "bullet_list_item",
    "text": "Scheduled maintenance windows (notified 48 hours in advance)."
  },
  {
    "type": "bullet_list_item",
    "text": "Force majeure events (e.g., natural disasters, widespread ISP outages)."
  },
  {
    "type": "bullet_list_item",
    "text": "Malicious actions resulting from compromised Client credentials."
  },
  {
    "type": "heading",
    "level": 2,
    "text": "5. Escalation Matrix"
  },
  {
    "type": "numbered_list_item",
    "text": "**Tier 1 Support:** Standard helpdesk ticketing system."
  },
  {
    "type": "numbered_list_item",
    "text": "**Tier 2 Engineering:** Triggered if ticket remains unresolved for 4 hours."
  },
  {
    "type": "numbered_list_item",
    "text": "**Account Manager:** Triggered if Severity 1 issue persists beyond 2 hours."
  },
  {
    "type": "heading",
    "level": 2,
    "text": "6. Service Credits & Penalties"
  },
  {
    "type": "paragraph",
    "text": "If the Provider fails to meet the 99.99% Network Uptime target in a given month, the Client is entitled to a Service Credit equal to **10% of the monthly billing cycle** for every 0.1% drop below the target, capped at 50% of the total monthly fee."
  }
];

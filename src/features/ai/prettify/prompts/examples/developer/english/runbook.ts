export const instructions = `
- 🔴 CRITICAL: Structure the document as a Runbook or Playbook.
- Use Level 1 for the Procedure Title.
- Use Level 2 for Prerequisites, Execution Steps, and Rollback Steps.
- Use numberedItems for the sequential steps.
- Use bold text for environment variables or commands.
- Do NOT use emojis.
`;

export const example = [
  { "heading": "Runbook: Manual Database Failover Procedure", "level": 1 },
  { "heading": "Prerequisites", "level": 2, "bulletItems": ["AWS CLI configured with `Production-Admin` permissions.", "SSH access to the bastion host.", "Approval from the Engineering Manager."] },
  { "heading": "Execution Steps", "level": 2, "numberedItems": ["1. Announce the maintenance window in the **#incidents-prod** Slack channel.", "2. Put the application in maintenance mode by setting **MAINTENANCE_MODE=true** in Parameter Store.", "3. Trigger the failover command via the AWS CLI.", "4. Verify the new Writer instance is accepting connections via the health check endpoint.", "5. Disable maintenance mode."] },
  { "heading": "AWS CLI Command", "level": 3, "content": "\`\`\`bash\naws rds failover-db-cluster --db-cluster-identifier prod-cluster-main\n\`\`\`" },
  { "heading": "Rollback Procedure", "level": 2, "content": "> **WARNING:** If the new Writer node fails to accept connections within 5 minutes, immediately trigger a reverse failover using the exact same CLI command and escalate to the Database Reliability Engineering team." }
];
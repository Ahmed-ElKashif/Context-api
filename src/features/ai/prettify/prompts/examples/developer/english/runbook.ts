export const instructions = `
- 🔴 CRITICAL: Structure the document as a Runbook or Playbook.
- Use Level 1 for the Procedure Title.
- Use Level 2 for Prerequisites, Execution Steps, and Rollback Steps.
- Use numberedItems for the sequential steps.
- Use bold text for environment variables or commands.
- Do NOT use emojis.
`;

export const example = [
  {
    "type": "heading",
    "level": 1,
    "text": "Runbook: Manual Database Failover Procedure"
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Prerequisites"
  },
  {
    "type": "mcq_option",
    "letter": "A",
    "text": "WS CLI configured with `Production-Admin` permissions."
  },
  {
    "type": "bullet_list_item",
    "text": "SSH access to the bastion host."
  },
  {
    "type": "bullet_list_item",
    "text": "Approval from the Engineering Manager."
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Execution Steps"
  },
  {
    "type": "numbered_list_item",
    "text": "Announce the maintenance window in the **#incidents-prod** Slack channel."
  },
  {
    "type": "numbered_list_item",
    "text": "Put the application in maintenance mode by setting **MAINTENANCE_MODE=true** in Parameter Store."
  },
  {
    "type": "numbered_list_item",
    "text": "Trigger the failover command via the AWS CLI."
  },
  {
    "type": "numbered_list_item",
    "text": "Verify the new Writer instance is accepting connections via the health check endpoint."
  },
  {
    "type": "numbered_list_item",
    "text": "Disable maintenance mode."
  },
  {
    "type": "heading",
    "level": 3,
    "text": "AWS CLI Command"
  },
  {
    "type": "code",
    "language": "bash",
    "text": "aws rds failover-db-cluster --db-cluster-identifier prod-cluster-main"
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Rollback Procedure"
  },
  {
    "type": "quote",
    "text": "**WARNING:** If the new Writer node fails to accept connections within 5 minutes, immediately trigger a reverse failover using the exact same CLI command and escalate to the Database Reliability Engineering team."
  }
];
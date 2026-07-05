export const instructions = `
- 🔴 CRITICAL: Structure the document as a Post-Mortem or Root Cause Analysis (RCA).
- Use Level 1 for the Incident Title.
- Use Level 2 for Summary, Timeline, Root Cause, and Action Items.
- Use bulletItems with bold names/timestamps for the timeline.
- Do NOT use emojis.
`;

export const example = [
  {
    "type": "heading",
    "level": 1,
    "text": "Post-Mortem: Production Database Outage on Nov 14"
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Incident Summary"
  },
  {
    "type": "paragraph",
    "text": "On November 14, 2026, the primary PostgreSQL database became unresponsive, leading to a complete global outage of the customer portal for 42 minutes. The issue was traced back to an unindexed query introduced in the v3.1 release."
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Timeline (UTC)"
  },
  {
    "type": "bullet_list_item",
    "text": "**14:02** - PagerDuty alerts triggered for elevated 502 HTTP errors."
  },
  {
    "type": "bullet_list_item",
    "text": "**14:05** - On-call engineer identifies 100% CPU utilization on the primary DB instance."
  },
  {
    "type": "bullet_list_item",
    "text": "**14:15** - Discovered a long-running query causing a table lock on `users_analytics`."
  },
  {
    "type": "bullet_list_item",
    "text": "**14:30** - Query killed manually, DB CPU returns to normal."
  },
  {
    "type": "bullet_list_item",
    "text": "**14:44** - Emergency hotfix deployed adding the missing index. Services fully restored."
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Root Cause Analysis"
  },
  {
    "type": "paragraph",
    "text": "A developer added a new dashboard widget that joined three large tables without specifying a composite index. The query slipped through staging because the staging environment only had a fraction of the production dataset, masking the performance degradation."
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Action Items"
  },
  {
    "type": "bullet_list_item",
    "text": "Engineering:** Implement automated query plan analysis in CI/CD. (Owner: Sarah)"
  },
  {
    "type": "bullet_list_item",
    "text": "DevOps:** Mirror production data volume to the staging environment. (Owner: DevOps Team)"
  },
  {
    "type": "bullet_list_item",
    "text": "**Process:** Require DBA approval for any PRs modifying the `analytics` schema. (Owner: CTO)"
  }
];
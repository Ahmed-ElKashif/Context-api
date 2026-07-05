export const instructions = `
- 🔴 CRITICAL: Structure the document as a Security Audit or Vulnerability Report.
- Use Level 1 for the Audit Title.
- Use Level 2 for the Executive Summary, Identified Vulnerabilities, and Mitigation Strategies.
- Bold the CVE identifiers and Severity levels.
- Do NOT use emojis.
`;

export const example = [
  {
    "type": "heading",
    "level": 1,
    "text": "Security Audit Report: Q3 Platform Assessment"
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Executive Summary"
  },
  {
    "type": "paragraph",
    "text": "An external penetration test was conducted against the production API infrastructure between Sept 1 and Sept 5. The assessment revealed 1 Critical vulnerability, 2 High vulnerabilities, and 4 Low vulnerabilities. Immediate remediation is required for the Critical finding."
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Identified Vulnerabilities"
  },
  {
    "type": "bullet_list_item",
    "text": "**[CRITICAL] SQL Injection in Reporting Endpoint:** The `/api/v1/reports/custom` endpoint directly interpolates the `sortBy` query parameter into the raw SQL query, allowing for arbitrary code execution."
  },
  {
    "type": "bullet_list_item",
    "text": "**[HIGH] Insecure Direct Object Reference (IDOR):** Users can access other tenants' billing invoices by simply enumerating the `invoice_id` integer in the URL."
  },
  {
    "type": "bullet_list_item",
    "text": "**[LOW] Missing Rate Limiting:** The password reset endpoint lacks rate limiting, making it susceptible to email enumeration."
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Mitigation Strategy"
  },
  {
    "type": "paragraph",
    "text": "For the SQL Injection, engineering must immediately replace all raw SQL interpolation with parameterized queries using the TypeORM QueryBuilder. For the IDOR, middleware must be added to assert that the `tenant_id` of the requested resource matches the JWT payload."
  }
];
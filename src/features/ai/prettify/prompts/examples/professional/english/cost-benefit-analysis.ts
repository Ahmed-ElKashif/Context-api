export const instructions = `
- 🔴 CRITICAL: Structure the document as a formal Cost-Benefit Analysis (CBA).
- Use Level 1 for the main Title.
- Use Level 2 for Executive Summary, Proposed Initiative, Costs, Benefits, and Financial Metrics.
- Use a Markdown table to compare costs against benefits clearly.
- Ensure all financial figures (ROI, NPV, Payback Period) are accurately highlighted in bold.
- Do not use any emojis.
`;

export const example = [
  {
    "heading": "Cost-Benefit Analysis: Migration to Cloud Infrastructure",
    "level": 1
  },
  {
    "heading": "Executive Summary",
    "level": 2,
    "content": "This document analyzes the financial and operational impact of migrating our on-premise data centers to a fully managed AWS cloud infrastructure over the next 3 years.\n\n---"
  },
  {
    "heading": "Proposed Initiative",
    "level": 2,
    "content": "Decommission two physical data centers and transition 100% of production workloads to Amazon Web Services (AWS) using a phased approach starting Q1 2026."
  },
  {
    "heading": "Financial Comparison (3-Year Projection)",
    "level": 2,
    "content": "| Category | Description | Estimated Value (USD) |\n| --- | --- | --- |\n| **Cost** | Initial Migration & Consulting Fees | -$150,000 |\n| **Cost** | Cloud Architect Training | -$25,000 |\n| **Cost** | Annual AWS Subscription (3 Years) | -$360,000 |\n| **Benefit** | Savings on Server Hardware Leases | +$420,000 |\n| **Benefit** | Savings on Datacenter Energy & Cooling | +$180,000 |\n| **Benefit** | Reduction in IT Maintenance Hours | +$90,000 |\n| **Total Net Benefit** | **Projected Savings over 3 Years** | **+$155,000** |"
  },
  {
    "heading": "Intangible Benefits",
    "level": 2,
    "bulletItems": [
      "**Scalability:** Ability to automatically scale resources during peak holiday traffic.",
      "**Disaster Recovery:** Improved data redundancy across multiple geographic availability zones.",
      "**Security:** Access to enterprise-grade compliance and threat detection tools."
    ]
  },
  {
    "heading": "Key Financial Metrics",
    "level": 2,
    "bulletItems": [
      "**Total Investment Cost:** $535,000",
      "**Total Projected Returns:** $690,000",
      "**Return on Investment (ROI):** **28.9%**",
      "**Payback Period:** **14 Months**"
    ]
  },
  {
    "heading": "Recommendation",
    "level": 2,
    "content": "Given the positive ROI, rapid payback period, and significant operational improvements in scalability and security, we strongly recommend proceeding with the cloud migration initiative."
  }
];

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
    "type": "heading",
    "level": 1,
    "text": "Cost-Benefit Analysis: Migration to Cloud Infrastructure"
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Executive Summary"
  },
  {
    "type": "paragraph",
    "text": "This document analyzes the financial and operational impact of migrating our on-premise data centers to a fully managed AWS cloud infrastructure over the next 3 years.\n\n---"
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Proposed Initiative"
  },
  {
    "type": "paragraph",
    "text": "Decommission two physical data centers and transition 100% of production workloads to Amazon Web Services (AWS) using a phased approach starting Q1 2026."
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Financial Comparison (3-Year Projection)"
  },
  {
    "type": "table",
    "headers": [
      "Category",
      "Description",
      "Estimated Value (USD)"
    ],
    "rows": [
      [
        "**Cost**",
        "Initial Migration & Consulting Fees",
        "-$150,000"
      ],
      [
        "**Cost**",
        "Cloud Architect Training",
        "-$25,000"
      ],
      [
        "**Cost**",
        "Annual AWS Subscription (3 Years)",
        "-$360,000"
      ],
      [
        "**Benefit**",
        "Savings on Server Hardware Leases",
        "+$420,000"
      ],
      [
        "**Benefit**",
        "Savings on Datacenter Energy & Cooling",
        "+$180,000"
      ],
      [
        "**Benefit**",
        "Reduction in IT Maintenance Hours",
        "+$90,000"
      ],
      [
        "**Total Net Benefit**",
        "**Projected Savings over 3 Years**",
        "**+$155,000**"
      ]
    ]
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Intangible Benefits"
  },
  {
    "type": "bullet_list_item",
    "text": "**Scalability:** Ability to automatically scale resources during peak holiday traffic."
  },
  {
    "type": "bullet_list_item",
    "text": "Disaster Recovery:** Improved data redundancy across multiple geographic availability zones."
  },
  {
    "type": "bullet_list_item",
    "text": "**Security:** Access to enterprise-grade compliance and threat detection tools."
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Key Financial Metrics"
  },
  {
    "type": "bullet_list_item",
    "text": "**Total Investment Cost:** $535,000"
  },
  {
    "type": "bullet_list_item",
    "text": "**Total Projected Returns:** $690,000"
  },
  {
    "type": "bullet_list_item",
    "text": "**Return on Investment (ROI):** **28.9%**"
  },
  {
    "type": "bullet_list_item",
    "text": "**Payback Period:** **14 Months**"
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Recommendation"
  },
  {
    "type": "paragraph",
    "text": "Given the positive ROI, rapid payback period, and significant operational improvements in scalability and security, we strongly recommend proceeding with the cloud migration initiative."
  }
];

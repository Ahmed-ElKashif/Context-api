export const instructions = `
- 🔴 CRITICAL: Structure the document as a formal Job Description.
- Use Level 1 for the Job Title.
- Use Level 2 for the Header Block (Location, Department, Reporting To, Salary Range) and structure it cleanly.
- Use Level 2 for major sections like Role Overview, Key Responsibilities, Requirements, and Benefits.
- Use \`bulletItems\` heavily for lists of duties and qualifications.
- Do not use any emojis.
`;

export const example = [
  {
    "heading": "Senior Full-Stack Engineer",
    "level": 1
  },
  {
    "heading": "Position Details",
    "level": 2,
    "bulletItems": [
      "**Department:** Product Development",
      "**Location:** Remote (US/Canada)",
      "**Reporting To:** Director of Engineering",
      "**Employment Type:** Full-Time",
      "**Salary Range:** $130,000 - $160,000 USD + Equity"
    ]
  },
  {
    "heading": "Role Overview",
    "level": 2,
    "content": "We are seeking a highly experienced Senior Full-Stack Engineer to lead the architectural design and implementation of our next-generation cloud logistics platform. You will play a critical role in scaling our microservices and mentoring junior developers.\n\n---"
  },
  {
    "heading": "Key Responsibilities",
    "level": 2,
    "bulletItems": [
      "Design, build, and maintain scalable, high-performance Node.js backend services and React frontend applications.",
      "Lead technical code reviews and establish engineering best practices for the team.",
      "Collaborate with Product Managers and UI/UX designers to translate requirements into technical specifications.",
      "Optimize database queries (PostgreSQL/MongoDB) to reduce API latency by 30%."
    ]
  },
  {
    "heading": "Required Qualifications",
    "level": 2,
    "bulletItems": [
      "**Experience:** 5+ years of professional software development experience.",
      "**Core Stack:** Deep expertise in TypeScript, React, Node.js, and Express.",
      "**Infrastructure:** Proven experience with AWS (EC2, S3, RDS) and Docker containerization.",
      "**Soft Skills:** Excellent written and verbal communication skills; ability to explain complex technical concepts to non-technical stakeholders."
    ]
  },
  {
    "heading": "Nice to Have",
    "level": 2,
    "bulletItems": [
      "Familiarity with GraphQL and Apollo Server.",
      "Prior experience working in the logistics or supply-chain industry.",
      "Contributions to open-source projects."
    ]
  },
  {
    "heading": "Benefits & Perks",
    "level": 2,
    "bulletItems": [
      "100% employer-paid health, dental, and vision insurance.",
      "Unlimited Paid Time Off (PTO) with a mandatory minimum of 15 days.",
      "$1,500 annual home-office stipend.",
      "401(k) matching up to 5%."
    ]
  }
];

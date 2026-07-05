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
    "type": "heading",
    "level": 1,
    "text": "Senior Full-Stack Engineer"
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Position Details"
  },
  {
    "type": "bullet_list_item",
    "text": "Department:** Product Development"
  },
  {
    "type": "bullet_list_item",
    "text": "**Location:** Remote (US/Canada)"
  },
  {
    "type": "bullet_list_item",
    "text": "**Reporting To:** Director of Engineering"
  },
  {
    "type": "bullet_list_item",
    "text": "Employment Type:** Full-Time"
  },
  {
    "type": "bullet_list_item",
    "text": "**Salary Range:** $130,000 - $160,000 USD + Equity"
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Role Overview"
  },
  {
    "type": "paragraph",
    "text": "We are seeking a highly experienced Senior Full-Stack Engineer to lead the architectural design and implementation of our next-generation cloud logistics platform. You will play a critical role in scaling our microservices and mentoring junior developers.\n\n---"
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Key Responsibilities"
  },
  {
    "type": "bullet_list_item",
    "text": "Design, build, and maintain scalable, high-performance Node.js backend services and React frontend applications."
  },
  {
    "type": "bullet_list_item",
    "text": "Lead technical code reviews and establish engineering best practices for the team."
  },
  {
    "type": "bullet_list_item",
    "text": "Collaborate with Product Managers and UI/UX designers to translate requirements into technical specifications."
  },
  {
    "type": "bullet_list_item",
    "text": "Optimize database queries (PostgreSQL/MongoDB) to reduce API latency by 30%."
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Required Qualifications"
  },
  {
    "type": "bullet_list_item",
    "text": "Experience:** 5+ years of professional software development experience."
  },
  {
    "type": "bullet_list_item",
    "text": "Core Stack:** Deep expertise in TypeScript, React, Node.js, and Express."
  },
  {
    "type": "bullet_list_item",
    "text": "**Infrastructure:** Proven experience with AWS (EC2, S3, RDS) and Docker containerization."
  },
  {
    "type": "bullet_list_item",
    "text": "**Soft Skills:** Excellent written and verbal communication skills; ability to explain complex technical concepts to non-technical stakeholders."
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Nice to Have"
  },
  {
    "type": "bullet_list_item",
    "text": "Familiarity with GraphQL and Apollo Server."
  },
  {
    "type": "bullet_list_item",
    "text": "Prior experience working in the logistics or supply-chain industry."
  },
  {
    "type": "bullet_list_item",
    "text": "Contributions to open-source projects."
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Benefits & Perks"
  },
  {
    "type": "bullet_list_item",
    "text": "100% employer-paid health, dental, and vision insurance."
  },
  {
    "type": "bullet_list_item",
    "text": "Unlimited Paid Time Off (PTO) with a mandatory minimum of 15 days."
  },
  {
    "type": "bullet_list_item",
    "text": "$1,500 annual home-office stipend."
  },
  {
    "type": "bullet_list_item",
    "text": "401(k) matching up to 5%."
  }
];

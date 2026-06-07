export const instructions = `
- Job roles, education degrees, and significant projects MUST be level 3 sections.
- The company or university name and dates should be in the content of the level 3 section.
- Accomplishments and responsibilities MUST be \`bulletItems\` under the role.
- Skills and Certifications should be grouped as \`bulletItems\`.
- Use **bold** markdown to emphasize key terms.
- Do not use any emojis.
`;

export const example = [
  {
    "heading": "Jane Doe",
    "level": 1
  },
  {
    "heading": "Contact Information",
    "level": 2,
    "content": "jane.doe@email.com | (555) 123-4567 | San Francisco, CA | linkedin.com/in/janedoe\n\n---"
  },
  {
    "heading": "Professional Summary",
    "level": 2,
    "content": "A highly motivated Senior Software Engineer with over 8 years of experience designing scalable backend architectures and leading agile teams to deliver robust enterprise solutions."
  },
  {
    "heading": "Professional Experience",
    "level": 2,
    "content": "---\n"
  },
  {
    "heading": "Senior Software Engineer",
    "level": 3,
    "content": "**Acme Corporation** | Jan 2020 - Present",
    "bulletItems": [
      "**Architecture:** Architected and deployed a highly scalable microservices platform using Node.js and AWS, serving 5M+ daily requests.",
      "**Leadership:** Mentored a team of 5 junior engineers and established code review best practices.",
      "**Optimization:** Reduced API latency by 40% through database query optimization."
    ]
  },
  {
    "heading": "Software Engineer II",
    "level": 3,
    "content": "**Tech Solutions Inc.** | May 2018 - Dec 2019",
    "bulletItems": [
      "Developed interactive UI components using React and Redux.",
      "Integrated third-party payment gateways (Stripe) resulting in a 15% increase in conversion."
    ]
  },
  {
    "heading": "Education",
    "level": 2,
    "content": "---\n"
  },
  {
    "heading": "Bachelor of Science in Computer Science",
    "level": 3,
    "content": "**State University** | Graduated May 2018",
    "bulletItems": [
      "GPA: 3.8/4.0",
      "Capstone Project: AI-driven autonomous rover."
    ]
  },
  {
    "heading": "Skills & Certifications",
    "level": 2,
    "content": "---\n",
    "bulletItems": [
      "**Languages:** TypeScript, Python, Go, SQL",
      "**Frameworks:** React, Node.js, Express, Django",
      "**Certifications:** AWS Certified Solutions Architect (2023)"
    ]
  }
];


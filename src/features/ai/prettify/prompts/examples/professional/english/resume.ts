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
    "type": "heading",
    "level": 1,
    "text": "Jane Doe"
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Contact Information"
  },
  {
    "type": "paragraph",
    "text": "jane.doe@email.com | (555) 123-4567 | San Francisco, CA | linkedin.com/in/janedoe\n\n---"
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Professional Summary"
  },
  {
    "type": "paragraph",
    "text": "A highly motivated Senior Software Engineer with over 8 years of experience designing scalable backend architectures and leading agile teams to deliver robust enterprise solutions."
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Professional Experience"
  },
  {
    "type": "paragraph",
    "text": "---"
  },
  {
    "type": "heading",
    "level": 3,
    "text": "Senior Software Engineer"
  },
  {
    "type": "paragraph",
    "text": "**Acme Corporation** | Jan 2020 - Present"
  },
  {
    "type": "bullet_list_item",
    "text": "Architecture:** Architected and deployed a highly scalable microservices platform using Node.js and AWS, serving 5M+ daily requests."
  },
  {
    "type": "bullet_list_item",
    "text": "**Leadership:** Mentored a team of 5 junior engineers and established code review best practices."
  },
  {
    "type": "bullet_list_item",
    "text": "**Optimization:** Reduced API latency by 40% through database query optimization."
  },
  {
    "type": "heading",
    "level": 3,
    "text": "Software Engineer II"
  },
  {
    "type": "paragraph",
    "text": "**Tech Solutions Inc.** | May 2018 - Dec 2019"
  },
  {
    "type": "bullet_list_item",
    "text": "Developed interactive UI components using React and Redux."
  },
  {
    "type": "bullet_list_item",
    "text": "Integrated third-party payment gateways (Stripe) resulting in a 15% increase in conversion."
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Education"
  },
  {
    "type": "paragraph",
    "text": "---"
  },
  {
    "type": "heading",
    "level": 3,
    "text": "Bachelor of Science in Computer Science"
  },
  {
    "type": "paragraph",
    "text": "**State University** | Graduated May 2018"
  },
  {
    "type": "bullet_list_item",
    "text": "GPA: 3.8/4.0"
  },
  {
    "type": "bullet_list_item",
    "text": "Capstone Project: AI-driven autonomous rover."
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Skills & Certifications"
  },
  {
    "type": "paragraph",
    "text": "---"
  },
  {
    "type": "bullet_list_item",
    "text": "**Languages:** TypeScript, Python, Go, SQL"
  },
  {
    "type": "bullet_list_item",
    "text": "Frameworks:** React, Node.js, Express, Django"
  },
  {
    "type": "bullet_list_item",
    "text": "Certifications:** AWS Certified Solutions Architect (2023)"
  }
];


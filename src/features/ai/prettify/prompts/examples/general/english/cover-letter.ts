export const instructions = `
- 🔴 CRITICAL: Structure the document as a formal Cover Letter for a job application.
- Use Level 1 for the Applicant's Name and Contact Info block.
- Use Level 2 for the Employer's Contact Info and the Salutation.
- Ensure paragraphs are clean and readable, representing the body of the letter.
- Use \`bulletItems\` only if the applicant is highlighting specific key achievements within the body.
- End with a formal sign-off.
- Do not use any emojis.
`;

export const example = [
  {
    "heading": "Jane Doe",
    "level": 1
  },
  {
    "heading": "Applicant Details",
    "level": 2,
    "content": "123 Elm Street, Springfield, IL 62701\njane.doe@email.com | (555) 987-6543 | linkedin.com/in/janedoe\nOctober 14, 2026\n\n---"
  },
  {
    "heading": "Employer Details",
    "level": 2,
    "content": "**To:**\nHiring Manager\nTech Innovators Inc.\n456 Silicon Ave, San Francisco, CA 94107"
  },
  {
    "heading": "Re: Application for Senior Product Designer",
    "level": 2,
    "content": "Dear Hiring Manager,"
  },
  {
    "level": 2,
    "content": "I am writing to express my strong interest in the Senior Product Designer position at Tech Innovators Inc. With over six years of experience specializing in user-centric design and scalable design systems, I have long admired your team's commitment to creating intuitive, accessible software for the education sector."
  },
  {
    "level": 2,
    "content": "In my most recent role at EduTech Solutions, I led the redesign of our core mobile application. My contributions resulted in several key outcomes:"
  },
  {
    "bulletItems": [
      "Increased daily active user engagement by 35% within three months of launch.",
      "Established a comprehensive UI component library, reducing development handoff time by 20%.",
      "Spearheaded accessibility audits, ensuring full compliance with WCAG 2.1 AA standards."
    ]
  },
  {
    "level": 2,
    "content": "I thrive in highly collaborative environments and am passionate about bridging the gap between complex technical constraints and seamless user experiences. I am confident that my background in both UX research and visual design makes me a strong fit for Tech Innovators Inc."
  },
  {
    "level": 2,
    "content": "I have enclosed my resume and a link to my portfolio for your review. Thank you for your time and consideration. I look forward to the possibility of discussing how I can contribute to your team.\n\nSincerely,\n\n**Jane Doe**"
  }
];

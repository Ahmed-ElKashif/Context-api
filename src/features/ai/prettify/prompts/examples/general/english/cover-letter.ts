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
    "type": "heading",
    "level": 1,
    "text": "Jane Doe"
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Applicant Details"
  },
  {
    "type": "paragraph",
    "text": "123 Elm Street, Springfield, IL 62701\njane.doe@email.com | (555) 987-6543 | linkedin.com/in/janedoe\nOctober 14, 2026\n\n---"
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Employer Details"
  },
  {
    "type": "paragraph",
    "text": "**To:**\nHiring Manager\nTech Innovators Inc.\n456 Silicon Ave, San Francisco, CA 94107"
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Re: Application for Senior Product Designer"
  },
  {
    "type": "paragraph",
    "text": "Dear Hiring Manager,"
  },
  {
    "type": "paragraph",
    "text": "I am writing to express my strong interest in the Senior Product Designer position at Tech Innovators Inc. With over six years of experience specializing in user-centric design and scalable design systems, I have long admired your team's commitment to creating intuitive, accessible software for the education sector."
  },
  {
    "type": "paragraph",
    "text": "In my most recent role at EduTech Solutions, I led the redesign of our core mobile application. My contributions resulted in several key outcomes:"
  },
  {
    "type": "bullet_list_item",
    "text": "Increased daily active user engagement by 35% within three months of launch."
  },
  {
    "type": "bullet_list_item",
    "text": "Established a comprehensive UI component library, reducing development handoff time by 20%."
  },
  {
    "type": "bullet_list_item",
    "text": "Spearheaded accessibility audits, ensuring full compliance with WCAG 2.1 AA standards."
  },
  {
    "type": "paragraph",
    "text": "I thrive in highly collaborative environments and am passionate about bridging the gap between complex technical constraints and seamless user experiences. I am confident that my background in both UX research and visual design makes me a strong fit for Tech Innovators Inc."
  },
  {
    "type": "paragraph",
    "text": "I have enclosed my resume and a link to my portfolio for your review. Thank you for your time and consideration. I look forward to the possibility of discussing how I can contribute to your team.\n\nSincerely,\n\n**Jane Doe**"
  }
];

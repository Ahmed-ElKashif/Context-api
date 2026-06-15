export const instructions = `
- 🔴 CRITICAL: Structure the document as a formal Complaint Letter or Customer Grievance.
- Use Level 1 for the Subject or Title.
- Use Level 2 to cleanly display the Sender and Recipient information.
- Format the body as clear, professional paragraphs.
- Use \`bulletItems\` to list specific incidents, dates, or defective items.
- Include a clear call to action (Resolution Requested) at the end.
- Do not use any emojis.
`;

export const example = [
  {
    "heading": "Formal Complaint: Defective Merchandise and Poor Customer Service",
    "level": 1
  },
  {
    "heading": "Contact Details",
    "level": 2,
    "content": "**From:** Robert Evans (robert.evans@email.com | 555-0192)\n**To:** Customer Service Management, Apex Electronics\n**Date:** August 22, 2026\n**Order Number:** #AE-9876543\n\n---"
  },
  {
    "heading": "To Whom It May Concern,",
    "level": 2,
    "content": "I am writing to formally lodge a complaint regarding a recent purchase and my subsequent experience with your customer service department."
  },
  {
    "heading": "The Issue",
    "level": 2,
    "content": "On August 10th, I purchased a ProVision 4K Monitor from your online store. The item was delivered on August 14th. Upon opening the package, I discovered several significant issues:"
  },
  {
    "bulletItems": [
      "The screen had a severe crack extending from the bottom left corner.",
      "The included HDMI cable was missing entirely.",
      "The factory seal on the inner box appeared to have been broken prior to shipping."
    ]
  },
  {
    "heading": "Customer Service Experience",
    "level": 2,
    "content": "I immediately contacted your support hotline on August 15th. The representative I spoke with, \"Daniel\", was dismissive and stated that physical damage is not covered, despite my insistence that it arrived in this condition. He disconnected the call abruptly before I could request a supervisor."
  },
  {
    "heading": "Resolution Requested",
    "level": 2,
    "content": "I have been a loyal customer of Apex Electronics for over five years. I expect a prompt resolution to this matter. Specifically, I am requesting:"
  },
  {
    "numberedItems": [
      "1. A prepaid return shipping label for the defective monitor.",
      "2. A full refund to my original payment method, OR a brand-new replacement unit shipped expedited."
    ]
  },
  {
    "level": 2,
    "content": "I have attached photographs of the damaged unit and the unsealed box. I expect to hear from a management representative within three business days.\n\nSincerely,\n\n**Robert Evans**"
  }
];

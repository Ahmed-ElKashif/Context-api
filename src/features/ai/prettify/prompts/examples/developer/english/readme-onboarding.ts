export const instructions = `
- 🔴 CRITICAL: Structure the document as a Readme or Project Onboarding Guide.
- Use Level 1 for the Project Title.
- Use Level 2 for Prerequisites, Installation, and Environment Variables.
- Use code blocks for commands.
- Do NOT use emojis.
`;

export const example = [
  {
    "type": "heading",
    "level": 1,
    "text": "Project Alpha: Frontend Client Application"
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Overview"
  },
  {
    "type": "paragraph",
    "text": "This repository contains the React-based frontend for Project Alpha. It utilizes Vite for fast bundling, TailwindCSS for styling, and Zustand for state management."
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Prerequisites"
  },
  {
    "type": "bullet_list_item",
    "text": "Node.js v20.x or higher"
  },
  {
    "type": "bullet_list_item",
    "text": "Yarn package manager"
  },
  {
    "type": "bullet_list_item",
    "text": "Docker (for running the local backend mock)"
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Local Installation"
  },
  {
    "type": "numbered_list_item",
    "text": "Clone the repository."
  },
  {
    "type": "numbered_list_item",
    "text": "Run `yarn install` to fetch dependencies."
  },
  {
    "type": "numbered_list_item",
    "text": "Copy the sample environment file: `cp .env.example .env.local`"
  },
  {
    "type": "numbered_list_item",
    "text": "Start the development server using `yarn dev`."
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Environment Variables"
  },
  {
    "type": "paragraph",
    "text": "The following variables must be set in your `.env.local` file:\n\n- **`VITE_API_BASE_URL`**: The URL of the backend API (default: `http://localhost:3000`).\n- **`VITE_STRIPE_PUBLIC_KEY`**: The public key for the Stripe sandbox."
  }
];
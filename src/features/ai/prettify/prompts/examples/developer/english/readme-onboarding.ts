export const instructions = `
- 🔴 CRITICAL: Structure the document as a Readme or Project Onboarding Guide.
- Use Level 1 for the Project Title.
- Use Level 2 for Prerequisites, Installation, and Environment Variables.
- Use code blocks for commands.
- Do NOT use emojis.
`;

export const example = [
  { "heading": "Project Alpha: Frontend Client Application", "level": 1 },
  { "heading": "Overview", "level": 2, "content": "This repository contains the React-based frontend for Project Alpha. It utilizes Vite for fast bundling, TailwindCSS for styling, and Zustand for state management." },
  { "heading": "Prerequisites", "level": 2, "bulletItems": ["Node.js v20.x or higher", "Yarn package manager", "Docker (for running the local backend mock)"] },
  { "heading": "Local Installation", "level": 2, "numberedItems": ["1. Clone the repository.", "2. Run `yarn install` to fetch dependencies.", "3. Copy the sample environment file: `cp .env.example .env.local`", "4. Start the development server using `yarn dev`."] },
  { "heading": "Environment Variables", "level": 2, "content": "The following variables must be set in your `.env.local` file:\n\n- **`VITE_API_BASE_URL`**: The URL of the backend API (default: `http://localhost:3000`).\n- **`VITE_STRIPE_PUBLIC_KEY`**: The public key for the Stripe sandbox." }
];
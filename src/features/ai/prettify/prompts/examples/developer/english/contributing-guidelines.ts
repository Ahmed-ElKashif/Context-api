export const instructions = `
- 🔴 CRITICAL: Structure the document as Contributing Guidelines for open source or team workflows.
- Use Level 1 for the Title.
- Use Level 2 for Branching Strategy, Commit Standards, and PR Process.
- Do NOT use emojis.
`;

export const example = [
  { "heading": "Contributing to Core UI Component Library", "level": 1 },
  { "heading": "Branching Strategy", "level": 2, "content": "We follow a strict GitFlow branching model. All active development occurs on the `develop` branch. Never push directly to `main`." },
  { "heading": "Branch Naming Conventions", "level": 3, "bulletItems": ["**Features:** `feature/ticket-number-short-desc` (e.g., `feature/UI-102-button-component`)", "**Bugfixes:** `bugfix/ticket-number-short-desc`", "**Hotfixes:** `hotfix/critical-issue-desc`"] },
  { "heading": "Commit Message Standards", "level": 2, "content": "We use Conventional Commits to automatically generate changelogs. Every commit message must take the form of `<type>(<scope>): <subject>`." },
  { "heading": "Examples", "level": 3, "bulletItems": ["`feat(button): add secondary variant styling`", "`fix(modal): prevent scroll lock on unmount`", "`docs(readme): update installation instructions`"] },
  { "heading": "Pull Request Process", "level": 2, "numberedItems": ["1. Ensure your branch is rebased against the latest `develop`.", "2. Run `yarn test` and ensure 100% test coverage for new files.", "3. Submit the PR and request review from at least 2 core maintainers.", "4. Once approved, squash and merge your branch."] }
];
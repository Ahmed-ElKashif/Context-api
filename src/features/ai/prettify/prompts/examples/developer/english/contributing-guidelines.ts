export const instructions = `
- 🔴 CRITICAL: Structure the document as Contributing Guidelines for open source or team workflows.
- Use Level 1 for the Title.
- Use Level 2 for Branching Strategy, Commit Standards, and PR Process.
- Do NOT use emojis.
`;

export const example = [
  {
    "type": "heading",
    "level": 1,
    "text": "Contributing to Core UI Component Library"
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Branching Strategy"
  },
  {
    "type": "paragraph",
    "text": "We follow a strict GitFlow branching model. All active development occurs on the `develop` branch. Never push directly to `main`."
  },
  {
    "type": "heading",
    "level": 3,
    "text": "Branch Naming Conventions"
  },
  {
    "type": "bullet_list_item",
    "text": "Features:** `feature/ticket-number-short-desc` (e.g., `feature/UI-102-button-component`)"
  },
  {
    "type": "bullet_list_item",
    "text": "Bugfixes:** `bugfix/ticket-number-short-desc`"
  },
  {
    "type": "bullet_list_item",
    "text": "**Hotfixes:** `hotfix/critical-issue-desc`"
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Commit Message Standards"
  },
  {
    "type": "paragraph",
    "text": "We use Conventional Commits to automatically generate changelogs. Every commit message must take the form of `<type>(<scope>): <subject>`."
  },
  {
    "type": "heading",
    "level": 3,
    "text": "Examples"
  },
  {
    "type": "bullet_list_item",
    "text": "`feat(button): add secondary variant styling`"
  },
  {
    "type": "bullet_list_item",
    "text": "`fix(modal): prevent scroll lock on unmount`"
  },
  {
    "type": "bullet_list_item",
    "text": "`docs(readme): update installation instructions`"
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Pull Request Process"
  },
  {
    "type": "numbered_list_item",
    "text": "Ensure your branch is rebased against the latest `develop`."
  },
  {
    "type": "numbered_list_item",
    "text": "Run `yarn test` and ensure 100% test coverage for new files."
  },
  {
    "type": "numbered_list_item",
    "text": "Submit the PR and request review from at least 2 core maintainers."
  },
  {
    "type": "numbered_list_item",
    "text": "Once approved, squash and merge your branch."
  }
];
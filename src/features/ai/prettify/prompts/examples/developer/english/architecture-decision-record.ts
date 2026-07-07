export const instructions = `
- 🔴 CRITICAL: Structure the document as an Architecture Decision Record (ADR).
- Use Level 1 for the ADR Title.
- Use Level 2 for Context, Decision, and Consequences.
- Use bulletItems for "Positive Consequences" and "Negative Consequences".
- Emphasize key technical terms with Bold formatting.
- Do NOT use emojis.
`;

export const example = [
  {
    "type": "heading",
    "level": 1,
    "text": "ADR 004: Adopting GraphQL for the Public API"
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Context and Problem Statement"
  },
  {
    "type": "paragraph",
    "text": "Our current REST API requires clients to make multiple round-trip requests to fetch deeply nested relational data (e.g., a User and their Posts with Comments). This is causing significant performance bottlenecks on mobile clients on slow networks."
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Decision"
  },
  {
    "type": "paragraph",
    "text": "We will transition our public-facing API layer from REST to **GraphQL** using **Apollo Server**. We will implement a federated architecture to allow independent microservices to maintain their own subgraphs."
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Consequences"
  },
  {
    "type": "paragraph",
    "text": "This decision carries significant architectural trade-offs."
  },
  {
    "type": "heading",
    "level": 3,
    "text": "Positive Consequences"
  },
  {
    "type": "bullet_list_item",
    "text": "**Reduced Over-fetching:** Clients can specify exactly what data they need."
  },
  {
    "type": "bullet_list_item",
    "text": "**Strong Typing:** The GraphQL schema provides an automatic, strongly-typed contract between frontend and backend."
  },
  {
    "type": "bullet_list_item",
    "text": "**Tooling:** Excellent developer experience via GraphiQL and code generation tools."
  },
  {
    "type": "heading",
    "level": 3,
    "text": "Negative Consequences"
  },
  {
    "type": "bullet_list_item",
    "text": "Complexity:** Increased complexity in backend routing and resolving."
  },
  {
    "type": "bullet_list_item",
    "text": "Caching Challenges:** Standard HTTP caching mechanisms are harder to implement natively compared to REST."
  },
  {
    "type": "bullet_list_item",
    "text": "**N+1 Problem:** Requires strict enforcement of DataLoader patterns to prevent severe database performance hits."
  }
];
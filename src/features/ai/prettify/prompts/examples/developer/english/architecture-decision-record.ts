export const instructions = `
- 🔴 CRITICAL: Structure the document as an Architecture Decision Record (ADR).
- Use Level 1 for the ADR Title.
- Use Level 2 for Context, Decision, and Consequences.
- Use bulletItems for "Positive Consequences" and "Negative Consequences".
- Emphasize key technical terms with Bold formatting.
- Do NOT use emojis.
`;

export const example = [
  { "heading": "ADR 004: Adopting GraphQL for the Public API", "level": 1 },
  { "heading": "Context and Problem Statement", "level": 2, "content": "Our current REST API requires clients to make multiple round-trip requests to fetch deeply nested relational data (e.g., a User and their Posts with Comments). This is causing significant performance bottlenecks on mobile clients on slow networks." },
  { "heading": "Decision", "level": 2, "content": "We will transition our public-facing API layer from REST to **GraphQL** using **Apollo Server**. We will implement a federated architecture to allow independent microservices to maintain their own subgraphs." },
  { "heading": "Consequences", "level": 2, "content": "This decision carries significant architectural trade-offs." },
  { "heading": "Positive Consequences", "level": 3, "bulletItems": ["**Reduced Over-fetching:** Clients can specify exactly what data they need.", "**Strong Typing:** The GraphQL schema provides an automatic, strongly-typed contract between frontend and backend.", "**Tooling:** Excellent developer experience via GraphiQL and code generation tools."] },
  { "heading": "Negative Consequences", "level": 3, "bulletItems": ["**Complexity:** Increased complexity in backend routing and resolving.", "**Caching Challenges:** Standard HTTP caching mechanisms are harder to implement natively compared to REST.", "**N+1 Problem:** Requires strict enforcement of DataLoader patterns to prevent severe database performance hits."] }
];
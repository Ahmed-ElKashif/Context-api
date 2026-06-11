export const instructions = `
- 🔴 CRITICAL: Structure the document as an Environment Setup Guide.
- Use Level 1 for the Guide Title.
- Use Level 2 for Docker Configuration, Secrets Management, and Network Architecture.
- Do NOT use emojis.
`;

export const example = [
  { "heading": "Environment Setup: Microservices Local Infrastructure", "level": 1 },
  { "heading": "Overview", "level": 2, "content": "To emulate production locally, we use Docker Compose to spin up the API gateway, 3 microservices, a Postgres cluster, and a Redis cache." },
  { "heading": "Secrets and Environment Variables", "level": 2, "content": "Do NOT commit secrets to the repository. Request access to the `1Password` Engineering vault to retrieve the `.env.development` file. Place this file in the root directory before starting the containers." },
  { "heading": "Starting the Cluster", "level": 2, "content": "Run the following command to build and start the infrastructure in detached mode:\n\n\`\`\`bash\ndocker-compose up --build -d\n\`\`\`" },
  { "heading": "Network Ports", "level": 2, "bulletItems": ["**API Gateway:** localhost:8080", "**User Service:** localhost:3001", "**Payment Service:** localhost:3002", "**Postgres DB:** localhost:5432", "**Redis Cache:** localhost:6379"] },
  { "heading": "Troubleshooting", "level": 2, "content": "> **Note:** If the Postgres container crashes immediately on Apple Silicon (M1/M2), ensure you have set `platform: linux/amd64` in the docker-compose file." }
];
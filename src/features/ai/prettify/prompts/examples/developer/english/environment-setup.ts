export const instructions = `
- 🔴 CRITICAL: Structure the document as an Environment Setup Guide.
- Use Level 1 for the Guide Title.
- Use Level 2 for Docker Configuration, Secrets Management, and Network Architecture.
- Do NOT use emojis.
`;

export const example = [
  {
    "type": "heading",
    "level": 1,
    "text": "Environment Setup: Microservices Local Infrastructure"
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Overview"
  },
  {
    "type": "paragraph",
    "text": "To emulate production locally, we use Docker Compose to spin up the API gateway, 3 microservices, a Postgres cluster, and a Redis cache."
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Secrets and Environment Variables"
  },
  {
    "type": "paragraph",
    "text": "Do NOT commit secrets to the repository. Request access to the `1Password` Engineering vault to retrieve the `.env.development` file. Place this file in the root directory before starting the containers."
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Starting the Cluster"
  },
  {
    "type": "paragraph",
    "text": "Run the following command to build and start the infrastructure in detached mode:\n\n```bash\ndocker-compose up --build -d\n```"
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Network Ports"
  },
  {
    "type": "mcq_option",
    "letter": "A",
    "text": "PI Gateway:** localhost:8080"
  },
  {
    "type": "bullet_list_item",
    "text": "**User Service:** localhost:3001"
  },
  {
    "type": "bullet_list_item",
    "text": "**Payment Service:** localhost:3002"
  },
  {
    "type": "bullet_list_item",
    "text": "**Postgres DB:** localhost:5432"
  },
  {
    "type": "bullet_list_item",
    "text": "**Redis Cache:** localhost:6379"
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Troubleshooting"
  },
  {
    "type": "quote",
    "text": "**Note:** If the Postgres container crashes immediately on Apple Silicon (M1/M2), ensure you have set `platform: linux/amd64` in the docker-compose file."
  }
];
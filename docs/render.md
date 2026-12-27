# Context API on Render

Render deploys each push to `main` in the Context project’s Production environment.

Build with `npm ci --include=dev && npm run build` and start with `npm start`. Set `FRONTEND_URL` to `https://context-web-7g7p.onrender.com` without a trailing slash. Store database and provider credentials in Render environment variables.

Check [API health](https://context-api-6e8k.onrender.com/api/health) and confirm the startup logs show `MongoDB Connected`. The health handler can respond before the database connects.

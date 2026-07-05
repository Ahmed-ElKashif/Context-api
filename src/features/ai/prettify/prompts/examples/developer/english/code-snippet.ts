export const instructions = `
- 🔴 CRITICAL: Structure the document to preserve and highlight code snippets and technical logs.
- Use Level 1 for the script name, file name, or overall technical topic.
- Use Level 2 for distinct files, functions, or log sections.
- When the original text contains raw code, configuration, or log output, wrap it in a Markdown fenced code block (\`\`\`language) within the \`content\` field, preserving all indentation and line breaks.
- Do NOT rewrite or fix the code. Present it exactly as it appears.
- Do not use any emojis.
`;

export const example = [
  {
    "type": "heading",
    "level": 1,
    "text": "Authentication Middleware Setup"
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Overview"
  },
  {
    "type": "paragraph",
    "text": "The following code implements the JWT verification middleware used across the API."
  },
  {
    "type": "divider"
  },
  {
    "type": "heading",
    "level": 2,
    "text": "auth.middleware.ts"
  },
  {
    "type": "code",
    "language": "typescript",
    "text": "import jwt from 'jsonwebtoken';\nimport { Request, Response, NextFunction } from 'express';\n\nexport const protect = (req: Request, res: Response, next: NextFunction) => {\n  const token = req.headers.authorization?.split(' ')[1];\n  if (!token) return res.status(401).json({ error: 'Unauthorized' });\n\n  try {\n    const decoded = jwt.verify(token, process.env.JWT_SECRET!);\n    req.user = decoded;\n    next();\n  } catch (error) {\n    return res.status(401).json({ error: 'Invalid token' });\n  }\n};"
  },
  {
    "type": "heading",
    "level": 2,
    "text": "Server Error Logs"
  },
  {
    "type": "code",
    "language": "log",
    "text": "ERROR [2026-06-05 10:15:32]: Connection timeout at database layer.\nStack trace:\n  at Object.connect (/app/node_modules/mongoose/lib/connection.js:123)\n  at /app/src/db.ts:45:12"
  }
];


export const instructions = `
- 🔴 هام جداً: قم بهيكلة المستند للحفاظ على مقتطفات الأكواد وسجلات النظام (logs) وإبرازها.
- استخدم المستوى الأول (Level 1) لاسم السكريبت، أو اسم الملف، أو الموضوع التقني العام.
- استخدم المستوى الثاني (Level 2) للملفات المميزة، الدوال، أو أقسام السجلات.
- عندما يحتوي النص الأصلي على كود خام، إعدادات تكوين، أو مخرجات سجلات، قم بتغليفه في كتلة كود Markdown (\`\`\`language) ضمن حقل \`content\`، مع الحفاظ على جميع المسافات البادئة وفواصل الأسطر.
- لا تقم بإعادة كتابة أو إصلاح الكود. اعرضه تماماً كما يظهر.
- لا تستخدم أي رموز تعبيرية (Emojis).
`;

export const example = [
  {
    "heading": "إعداد البرمجيات الوسيطة للمصادقة (Authentication Middleware)",
    "level": 1
  },
  {
    "heading": "نظرة عامة",
    "level": 2,
    "content": "ينفذ الكود التالي البرمجيات الوسيطة للتحقق من رمز JWT والمستخدمة عبر واجهة برمجة التطبيقات (API).\n\n---"
  },
  {
    "heading": "auth.middleware.ts",
    "level": 2,
    "content": "\`\`\`typescript\nimport jwt from 'jsonwebtoken';\nimport { Request, Response, NextFunction } from 'express';\n\nexport const protect = (req: Request, res: Response, next: NextFunction) => {\n  const token = req.headers.authorization?.split(' ')[1];\n  if (!token) return res.status(401).json({ error: 'Unauthorized' });\n\n  try {\n    const decoded = jwt.verify(token, process.env.JWT_SECRET!);\n    req.user = decoded;\n    next();\n  } catch (error) {\n    return res.status(401).json({ error: 'Invalid token' });\n  }\n};\n\`\`\`"
  },
  {
    "heading": "سجلات أخطاء الخادم (Server Error Logs)",
    "level": 2,
    "content": "\`\`\`log\nERROR [2026-06-05 10:15:32]: Connection timeout at database layer.\nStack trace:\n  at Object.connect (/app/node_modules/mongoose/lib/connection.js:123)\n  at /app/src/db.ts:45:12\n\`\`\`"
  }
];

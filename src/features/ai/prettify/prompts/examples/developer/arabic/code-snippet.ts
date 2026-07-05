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
    "type": "heading",
    "level": 1,
    "text": "إعداد برمجيات المصادقة الوسيطة (Authentication Middleware)"
  },
  {
    "type": "heading",
    "level": 2,
    "text": "نظرة عامة"
  },
  {
    "type": "paragraph",
    "text": "يقوم الكود التالي بتنفيذ وسيط التحقق من صحة JWT المستخدم عبر واجهة برمجة التطبيقات."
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
    "text": "سجلات أخطاء الخادم"
  },
  {
    "type": "code",
    "language": "log",
    "text": "ERROR [2026-06-05 10:15:32]: Connection timeout at database layer.\nStack trace:\n  at Object.connect (/app/node_modules/mongoose/lib/connection.js:123)\n  at /app/src/db.ts:45:12"
  }
];

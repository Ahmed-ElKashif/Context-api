export const instructions = `
- 🔴 هام جداً: قم بهيكلة المستند كدليل إعداد بيئة (Environment Setup Guide).
- استخدم المستوى 1 لعنوان الدليل.
- استخدم المستوى 2 لتكوين Docker، إدارة الأسرار (Secrets)، ومعمارية الشبكة.
- لا تستخدم أي رموز تعبيرية (emojis).
`;

export const example = [
  { "heading": "إعداد البيئة: البنية التحتية المحلية للخدمات المصغرة", "level": 1 },
  { "heading": "نظرة عامة", "level": 2, "content": "لمحاكاة بيئة الإنتاج محلياً، نستخدم Docker Compose لتشغيل بوابة واجهة برمجة التطبيقات (API Gateway)، و 3 خدمات مصغرة، ومجموعة Postgres، وذاكرة تخزين مؤقت Redis." },
  { "heading": "الأسرار ومتغيرات البيئة", "level": 2, "content": "لا تقم بإيداع (Commit) الأسرار في المستودع. اطلب الوصول إلى قبو `1Password` الهندسي لاسترداد ملف `.env.development`. ضع هذا الملف في الدليل الجذر قبل بدء تشغيل الحاويات." },
  { "heading": "بدء تشغيل المجموعة", "level": 2, "content": "قم بتشغيل الأمر التالي لبناء وبدء البنية التحتية في الوضع المنفصل (Detached):\n\n\`\`\`bash\ndocker-compose up --build -d\n\`\`\`" },
  { "heading": "منافذ الشبكة", "level": 2, "bulletItems": ["**بوابة API:** localhost:8080", "**خدمة المستخدم:** localhost:3001", "**خدمة الدفع:** localhost:3002", "**قاعدة بيانات Postgres:** localhost:5432", "**ذاكرة التخزين المؤقت Redis:** localhost:6379"] },
  { "heading": "استكشاف الأخطاء وإصلاحها", "level": 2, "content": "> **ملاحظة:** إذا تعطلت حاوية Postgres على الفور على أنظمة Apple Silicon (M1/M2)، فتأكد من تعيين `platform: linux/amd64` في ملف docker-compose." }
];
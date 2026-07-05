export const instructions = `
- 🔴 هام جداً: قم بهيكلة المستند كدليل إعداد بيئة (Environment Setup Guide).
- استخدم المستوى 1 لعنوان الدليل.
- استخدم المستوى 2 لتكوين Docker، إدارة الأسرار (Secrets)، ومعمارية الشبكة.
- لا تستخدم أي رموز تعبيرية (emojis).
`;

export const example = [
  {
    "type": "heading",
    "level": 1,
    "text": "إعداد البيئة: البنية التحتية المحلية للخدمات المصغرة"
  },
  {
    "type": "heading",
    "level": 2,
    "text": "نظرة عامة"
  },
  {
    "type": "paragraph",
    "text": "لمحاكاة بيئة الإنتاج محلياً، نستخدم Docker Compose لتشغيل بوابة واجهة برمجة التطبيقات (API Gateway)، و 3 خدمات مصغرة، ومجموعة Postgres، وذاكرة تخزين مؤقت Redis."
  },
  {
    "type": "heading",
    "level": 2,
    "text": "الأسرار ومتغيرات البيئة"
  },
  {
    "type": "paragraph",
    "text": "لا تقم بإيداع (Commit) الأسرار في المستودع. اطلب الوصول إلى قبو `1Password` الهندسي لاسترداد ملف `.env.development`. ضع هذا الملف في الدليل الجذر قبل بدء تشغيل الحاويات."
  },
  {
    "type": "heading",
    "level": 2,
    "text": "بدء تشغيل المجموعة"
  },
  {
    "type": "paragraph",
    "text": "قم بتشغيل الأمر التالي لبناء وبدء البنية التحتية في الوضع المنفصل (Detached):\n\n```bash\ndocker-compose up --build -d\n```"
  },
  {
    "type": "heading",
    "level": 2,
    "text": "منافذ الشبكة"
  },
  {
    "type": "bullet_list_item",
    "text": "**بوابة API:** localhost:8080"
  },
  {
    "type": "bullet_list_item",
    "text": "**خدمة المستخدم:** localhost:3001"
  },
  {
    "type": "bullet_list_item",
    "text": "**خدمة الدفع:** localhost:3002"
  },
  {
    "type": "bullet_list_item",
    "text": "**قاعدة بيانات Postgres:** localhost:5432"
  },
  {
    "type": "bullet_list_item",
    "text": "**ذاكرة التخزين المؤقت Redis:** localhost:6379"
  },
  {
    "type": "heading",
    "level": 2,
    "text": "استكشاف الأخطاء وإصلاحها"
  },
  {
    "type": "quote",
    "text": "**ملاحظة:** إذا تعطلت حاوية Postgres على الفور على أنظمة Apple Silicon (M1/M2)، فتأكد من تعيين `platform: linux/amd64` في ملف docker-compose."
  }
];
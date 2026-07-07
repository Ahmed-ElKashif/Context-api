export const instructions = `
- 🔴 هام جداً: قم بهيكلة المستند كملف تمهيدي (Readme) أو دليل بدء تشغيل المشروع (Onboarding).
- استخدم المستوى 1 لعنوان المشروع.
- استخدم المستوى 2 للمتطلبات المسبقة، التثبيت، ومتغيرات البيئة.
- استخدم الكتل البرمجية للأوامر.
- لا تستخدم أي رموز تعبيرية (emojis).
`;

export const example = [
  {
    "type": "heading",
    "level": 1,
    "text": "مشروع ألفا: تطبيق العميل للواجهة الأمامية"
  },
  {
    "type": "heading",
    "level": 2,
    "text": "نظرة عامة"
  },
  {
    "type": "paragraph",
    "text": "يحتوي هذا المستودع على الواجهة الأمامية المستندة إلى React لمشروع ألفا. يستخدم Vite للتجميع السريع، TailwindCSS للتنسيق، و Zustand لإدارة الحالة."
  },
  {
    "type": "heading",
    "level": 2,
    "text": "المتطلبات المسبقة"
  },
  {
    "type": "bullet_list_item",
    "text": "Node.js الإصدار 20.x أو أعلى"
  },
  {
    "type": "bullet_list_item",
    "text": "مدير الحزم Yarn"
  },
  {
    "type": "bullet_list_item",
    "text": "Docker (لتشغيل نموذج الواجهة الخلفية المحلي)"
  },
  {
    "type": "heading",
    "level": 2,
    "text": "التثبيت المحلي"
  },
  {
    "type": "numbered_list_item",
    "text": "انسخ (Clone) المستودع."
  },
  {
    "type": "numbered_list_item",
    "text": "قم بتشغيل `yarn install` لجلب التبعيات."
  },
  {
    "type": "numbered_list_item",
    "text": "انسخ ملف البيئة النموذجي: `cp .env.example .env.local`"
  },
  {
    "type": "numbered_list_item",
    "text": "ابدأ خادم التطوير باستخدام `yarn dev`."
  },
  {
    "type": "heading",
    "level": 2,
    "text": "متغيرات البيئة"
  },
  {
    "type": "paragraph",
    "text": "يجب تعيين المتغيرات التالية في ملف `.env.local` الخاص بك:\n\n- **`VITE_API_BASE_URL`**: عنوان URL لواجهة برمجة التطبيقات الخلفية (الافتراضي: `http://localhost:3000`).\n- **`VITE_STRIPE_PUBLIC_KEY`**: المفتاح العام لبيئة اختبار Stripe."
  }
];
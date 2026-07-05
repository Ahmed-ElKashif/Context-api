export const instructions = `
- 🔴 هام جداً: قم بهيكلة المستند كملاحظات مراجعة كود (Code Review Feedback).
- استخدم المستوى 1 لعنوان طلب السحب/المراجعة.
- استخدم المستوى 2 للملاحظات العامة، تعليقات على ملفات محددة، والمخاوف الأمنية.
- استخدم علامات الاقتباس (>) لاقتباس أسطر كود محددة.
- لا تستخدم أي رموز تعبيرية (emojis).
`;

export const example = [
  {
    "type": "heading",
    "level": 1,
    "text": "مراجعة كود: إضافة معالج Webhook الخاص بـ Stripe (#304)"
  },
  {
    "type": "heading",
    "level": 2,
    "text": "ملاحظات عامة"
  },
  {
    "type": "paragraph",
    "text": "بشكل عام، يبدو المنطق سليماً وتغطية الاختبار ممتازة. ومع ذلك، هناك بعض المشكلات الأمنية الحرجة فيما يتعلق بكيفية التحقق من صحة توقيع الـ webhook والتي يجب معالجتها قبل الدمج."
  },
  {
    "type": "heading",
    "level": 2,
    "text": "ملف: src/webhooks/stripe.controller.ts"
  },
  {
    "type": "quote",
    "text": "`const event = JSON.parse(req.body);`\n\n**مشكلة رئيسية:** لا يمكنك تحليل (Parse) الجسم قبل التحقق من التوقيع. يتطلب Stripe المخزن المؤقت (Buffer) الأولي غير المحلل لحساب HMAC. إذا قمت بتحليله أولاً، يتغير التنسيق وسيفشل التحقق من التوقيع باستمرار في الإنتاج."
  },
  {
    "type": "heading",
    "level": 2,
    "text": "ملف: src/services/subscription.service.ts"
  },
  {
    "type": "quote",
    "text": "`await this.db.query(`UPDATE users SET status = '${status}' WHERE id = ${userId}`);`\n\n**خلل أمني:** هذا عرضة لحقن SQL (SQL Injection). يرجى إعادة هيكلة هذا لاستخدام الاستعلامات ذات المعلمات (Parameterized Queries) بدلاً من استيفاء السلسلة النصية."
  },
  {
    "type": "heading",
    "level": 2,
    "text": "الحكم النهائي"
  },
  {
    "type": "paragraph",
    "text": "**الحالة:** تم طلب تغييرات. يرجى إخطاري بمجرد إصلاح مشكلة المخزن المؤقت الأولي."
  }
];
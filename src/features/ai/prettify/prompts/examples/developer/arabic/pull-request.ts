export const instructions = `
- 🔴 هام جداً: قم بهيكلة المستند كوصف لطلب سحب (Pull Request).
- استخدم المستوى 1 لعنوان طلب السحب.
- استخدم المستوى 2 لـ "ما الذي تغير"، "لماذا هذا ضروري"، و "خطوات الاختبار".
- استخدم numberedItems لخطوات الاختبار.
- استخدم كتلة برمجية (باستخدام \`\`\`bash أو ما شابه) لأي أوامر.
- لا تستخدم أي رموز تعبيرية (emojis).
`;

export const example = [
  {
    "type": "heading",
    "level": 1,
    "text": "طلب سحب: إعادة هيكلة البرمجيات الوسيطة للمصادقة لدعم تدوير JWT"
  },
  {
    "type": "heading",
    "level": 2,
    "text": "ما الذي تغير"
  },
  {
    "type": "bullet_list_item",
    "text": "تم استخراج منطق التحقق من الرمز المميز إلى فئة **TokenService** مخصصة."
  },
  {
    "type": "bullet_list_item",
    "text": "تم تنفيذ نقاط نهاية تحديث الرمز المميز (Refresh Token) في `auth.controller.ts`."
  },
  {
    "type": "bullet_list_item",
    "text": "تم تحديث مخطط قاعدة البيانات لتخزين رموز التحديث المجزأة (Hashed)."
  },
  {
    "type": "heading",
    "level": 2,
    "text": "لماذا هذا ضروري؟"
  },
  {
    "type": "paragraph",
    "text": "سابقاً، كان لرموز الوصول (Access Tokens) عمر طويل (24 ساعة) بدون استراتيجية تدوير. شكل هذا خطراً أمنياً. من خلال تنفيذ رموز وصول قصيرة العمر (15 دقيقة) ورموز تحديث طويلة العمر (7 أيام)، فإننا نقلل بشكل كبير من نصف قطر الانفجار لرمز مخترق. يغلق #402."
  },
  {
    "type": "heading",
    "level": 2,
    "text": "خطوات الاختبار"
  },
  {
    "type": "numbered_list_item",
    "text": "قم بالانتقال إلى هذا الفرع: `git checkout feature/jwt-rotation`"
  },
  {
    "type": "numbered_list_item",
    "text": "قم بتشغيل عمليات ترحيل قاعدة البيانات محلياً."
  },
  {
    "type": "numbered_list_item",
    "text": "ابدأ الخادم وسجل الدخول لتلقي حمولة الرمز المميز الجديدة."
  },
  {
    "type": "numbered_list_item",
    "text": "انتظر 15 دقيقة حتى تنتهي صلاحية رمز الوصول، ثم قم بتشغيل استدعاء واجهة برمجة التطبيقات للتحقق من تدفق التحديث التلقائي."
  },
  {
    "type": "heading",
    "level": 3,
    "text": "الأوامر"
  },
  {
    "type": "code",
    "language": "bash",
    "text": "npm run typeorm migration:run\nnpm run test:e2e"
  }
];
export const instructions = `
- 🔴 هام جداً: قم بهيكلة المستند كتقرير عن خطأ (Bug Report).
- استخدم المستوى 1 لعنوان الخطأ.
- استخدم المستوى 2 لـ "البيئة"، "خطوات إعادة الإنتاج"، "السلوك المتوقع"، و "السلوك الفعلي".
- قم بتوفير تتبع المكدس (Stack Traces) أو سجلات الأخطاء في كتلة برمجية مسيجة.
- لا تستخدم أي رموز تعبيرية (emojis).
`;

export const example = [
  {
    "type": "heading",
    "level": 1,
    "text": "خطأ: مهلة بوابة الدفع في تدفق الدفع (Checkout Flow)"
  },
  {
    "type": "heading",
    "level": 2,
    "text": "تفاصيل البيئة"
  },
  {
    "type": "bullet_list_item",
    "text": "**نظام التشغيل:** macOS 14.1"
  },
  {
    "type": "bullet_list_item",
    "text": "**المتصفح:** Chrome 119.0"
  },
  {
    "type": "bullet_list_item",
    "text": "**إصدار التطبيق:** v2.4.1-production"
  },
  {
    "type": "heading",
    "level": 2,
    "text": "خطوات إعادة الإنتاج"
  },
  {
    "type": "numbered_list_item",
    "text": "أضف أي عنصر إلى عربة التسوق وتابع إلى الدفع."
  },
  {
    "type": "numbered_list_item",
    "text": "أدخل تفاصيل بطاقة ائتمان صالحة باستخدام بطاقة اختبار Stripe."
  },
  {
    "type": "numbered_list_item",
    "text": "انقر على 'إكمال الشراء'."
  },
  {
    "type": "numbered_list_item",
    "text": "انتظر لمدة 30 ثانية."
  },
  {
    "type": "heading",
    "level": 2,
    "text": "السلوك المتوقع"
  },
  {
    "type": "paragraph",
    "text": "يجب إعادة توجيه المستخدم إلى صفحة `/checkout/success` في غضون 3-5 ثوانٍ بعد تأكيد نية الدفع."
  },
  {
    "type": "heading",
    "level": 2,
    "text": "السلوك الفعلي"
  },
  {
    "type": "paragraph",
    "text": "يتعلق مؤشر تحميل واجهة المستخدم (Spinner) إلى أجل غير مسمى. بعد 30 ثانية، تظهر نافذة خطأ 500 عامة. تمر عملية الدفع فعلياً في لوحة تحكم Stripe، ولكن تفشل حالة التطبيق في التحديث."
  },
  {
    "type": "heading",
    "level": 2,
    "text": "تتبع المكدس (Stack Trace)"
  },
  {
    "type": "code",
    "language": "log",
    "text": "Error: Timeout of 30000ms exceeded at WebhookReceiver.process (/src/webhooks/stripe.ts:42:11)"
  }
];
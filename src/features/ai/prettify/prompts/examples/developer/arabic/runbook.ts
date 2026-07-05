export const instructions = `
- 🔴 هام جداً: قم بهيكلة المستند كدليل تشغيل (Runbook) أو دليل اللعب (Playbook).
- استخدم المستوى 1 لعنوان الإجراء.
- استخدم المستوى 2 للمتطلبات المسبقة، خطوات التنفيذ، وخطوات التراجع (Rollback).
- استخدم numberedItems للخطوات المتسلسلة.
- استخدم النص العريض (Bold) لمتغيرات البيئة أو الأوامر.
- لا تستخدم أي رموز تعبيرية (emojis).
`;

export const example = [
  {
    "type": "heading",
    "level": 1,
    "text": "دليل التشغيل: إجراء تجاوز الفشل اليدوي لقاعدة البيانات (Manual Failover)"
  },
  {
    "type": "heading",
    "level": 2,
    "text": "المتطلبات المسبقة"
  },
  {
    "type": "bullet_list_item",
    "text": "تكوين واجهة سطر أوامر AWS (AWS CLI) بأذونات `Production-Admin`."
  },
  {
    "type": "bullet_list_item",
    "text": "وصول SSH إلى مضيف الحصن (Bastion Host)."
  },
  {
    "type": "bullet_list_item",
    "text": "موافقة من المدير الهندسي."
  },
  {
    "type": "heading",
    "level": 2,
    "text": "خطوات التنفيذ"
  },
  {
    "type": "numbered_list_item",
    "text": "أعلن عن نافذة الصيانة في قناة Slack **#incidents-prod**."
  },
  {
    "type": "numbered_list_item",
    "text": "ضع التطبيق في وضع الصيانة عن طريق ضبط **MAINTENANCE_MODE=true** في Parameter Store."
  },
  {
    "type": "numbered_list_item",
    "text": "قم بتشغيل أمر تجاوز الفشل عبر AWS CLI."
  },
  {
    "type": "numbered_list_item",
    "text": "تحقق من أن مثيل الكاتب (Writer) الجديد يقبل الاتصالات عبر نقطة نهاية الفحص الصحي (Health Check)."
  },
  {
    "type": "numbered_list_item",
    "text": "قم بتعطيل وضع الصيانة."
  },
  {
    "type": "heading",
    "level": 3,
    "text": "أمر AWS CLI"
  },
  {
    "type": "code",
    "language": "bash",
    "text": "aws rds failover-db-cluster --db-cluster-identifier prod-cluster-main"
  },
  {
    "type": "heading",
    "level": 2,
    "text": "إجراء التراجع (Rollback)"
  },
  {
    "type": "quote",
    "text": "**تحذير:** إذا فشلت عقدة الكاتب الجديدة في قبول الاتصالات في غضون 5 دقائق، فقم فوراً بتشغيل تجاوز فشل عكسي باستخدام نفس أمر CLI بالضبط وتصعيده إلى فريق هندسة موثوقية قواعد البيانات."
  }
];
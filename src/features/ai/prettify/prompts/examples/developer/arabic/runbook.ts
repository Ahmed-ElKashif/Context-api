export const instructions = `
- 🔴 هام جداً: قم بهيكلة المستند كدليل تشغيل (Runbook) أو دليل اللعب (Playbook).
- استخدم المستوى 1 لعنوان الإجراء.
- استخدم المستوى 2 للمتطلبات المسبقة، خطوات التنفيذ، وخطوات التراجع (Rollback).
- استخدم numberedItems للخطوات المتسلسلة.
- استخدم النص العريض (Bold) لمتغيرات البيئة أو الأوامر.
- لا تستخدم أي رموز تعبيرية (emojis).
`;

export const example = [
  { "heading": "دليل التشغيل: إجراء تجاوز الفشل اليدوي لقاعدة البيانات (Manual Failover)", "level": 1 },
  { "heading": "المتطلبات المسبقة", "level": 2, "bulletItems": ["تكوين واجهة سطر أوامر AWS (AWS CLI) بأذونات `Production-Admin`.", "وصول SSH إلى مضيف الحصن (Bastion Host).", "موافقة من المدير الهندسي."] },
  { "heading": "خطوات التنفيذ", "level": 2, "numberedItems": ["1. أعلن عن نافذة الصيانة في قناة Slack **#incidents-prod**.", "2. ضع التطبيق في وضع الصيانة عن طريق ضبط **MAINTENANCE_MODE=true** في Parameter Store.", "3. قم بتشغيل أمر تجاوز الفشل عبر AWS CLI.", "4. تحقق من أن مثيل الكاتب (Writer) الجديد يقبل الاتصالات عبر نقطة نهاية الفحص الصحي (Health Check).", "5. قم بتعطيل وضع الصيانة."] },
  { "heading": "أمر AWS CLI", "level": 3, "content": "\`\`\`bash\naws rds failover-db-cluster --db-cluster-identifier prod-cluster-main\n\`\`\`" },
  { "heading": "إجراء التراجع (Rollback)", "level": 2, "content": "> **تحذير:** إذا فشلت عقدة الكاتب الجديدة في قبول الاتصالات في غضون 5 دقائق، فقم فوراً بتشغيل تجاوز فشل عكسي باستخدام نفس أمر CLI بالضبط وتصعيده إلى فريق هندسة موثوقية قواعد البيانات." }
];
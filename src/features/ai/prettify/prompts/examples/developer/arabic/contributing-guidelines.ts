export const instructions = `
- 🔴 هام جداً: قم بهيكلة المستند كإرشادات مساهمة (Contributing Guidelines) للمشاريع مفتوحة المصدر أو سير عمل الفريق.
- استخدم المستوى 1 للعنوان.
- استخدم المستوى 2 لاستراتيجية التفرع، معايير الالتزام (Commits)، وعملية طلب السحب (PR).
- لا تستخدم أي رموز تعبيرية (emojis).
`;

export const example = [
  { "heading": "المساهمة في مكتبة مكونات واجهة المستخدم الأساسية", "level": 1 },
  { "heading": "استراتيجية التفرع (Branching Strategy)", "level": 2, "content": "نحن نتبع نموذج تفرع GitFlow الصارم. يحدث جميع التطوير النشط في فرع `develop`. لا تقم بالدفع (Push) مباشرة إلى `main` أبداً." },
  { "heading": "اصطلاحات تسمية الفروع", "level": 3, "bulletItems": ["**الميزات:** `feature/ticket-number-short-desc` (مثال: `feature/UI-102-button-component`)", "**إصلاحات الأخطاء:** `bugfix/ticket-number-short-desc`", "**الإصلاحات العاجلة (Hotfixes):** `hotfix/critical-issue-desc`"] },
  { "heading": "معايير رسائل الالتزام (Commit)", "level": 2, "content": "نستخدم الالتزامات التقليدية (Conventional Commits) لإنشاء سجلات التغيير تلقائياً. يجب أن تتخذ كل رسالة التزام شكل `<type>(<scope>): <subject>`." },
  { "heading": "أمثلة", "level": 3, "bulletItems": ["`feat(button): add secondary variant styling`", "`fix(modal): prevent scroll lock on unmount`", "`docs(readme): update installation instructions`"] },
  { "heading": "عملية طلب السحب (Pull Request)", "level": 2, "numberedItems": ["1. تأكد من إعادة تأسيس فرعك (Rebase) بناءً على أحدث `develop`.", "2. قم بتشغيل `yarn test` وتأكد من تغطية اختبار بنسبة 100% للملفات الجديدة.", "3. أرسل طلب السحب واطلب المراجعة من اثنين على الأقل من المشرفين الأساسيين.", "4. بمجرد الموافقة، قم بدمج (Squash and Merge) فرعك."] }
];
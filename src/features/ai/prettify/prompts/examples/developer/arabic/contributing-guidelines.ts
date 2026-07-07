export const instructions = `
- 🔴 هام جداً: قم بهيكلة المستند كإرشادات مساهمة (Contributing Guidelines) للمشاريع مفتوحة المصدر أو سير عمل الفريق.
- استخدم المستوى 1 للعنوان.
- استخدم المستوى 2 لاستراتيجية التفرع، معايير الالتزام (Commits)، وعملية طلب السحب (PR).
- لا تستخدم أي رموز تعبيرية (emojis).
`;

export const example = [
  {
    "type": "heading",
    "level": 1,
    "text": "المساهمة في مكتبة مكونات واجهة المستخدم الأساسية"
  },
  {
    "type": "heading",
    "level": 2,
    "text": "استراتيجية التفرع (Branching Strategy)"
  },
  {
    "type": "paragraph",
    "text": "نحن نتبع نموذج تفرع GitFlow الصارم. يحدث جميع التطوير النشط في فرع `develop`. لا تقم بالدفع (Push) مباشرة إلى `main` أبداً."
  },
  {
    "type": "heading",
    "level": 3,
    "text": "اصطلاحات تسمية الفروع"
  },
  {
    "type": "bullet_list_item",
    "text": "**الميزات:** `feature/ticket-number-short-desc` (مثال: `feature/UI-102-button-component`)"
  },
  {
    "type": "bullet_list_item",
    "text": "**إصلاحات الأخطاء:** `bugfix/ticket-number-short-desc`"
  },
  {
    "type": "bullet_list_item",
    "text": "**الإصلاحات العاجلة (Hotfixes):** `hotfix/critical-issue-desc`"
  },
  {
    "type": "heading",
    "level": 2,
    "text": "معايير رسائل الالتزام (Commit)"
  },
  {
    "type": "paragraph",
    "text": "نستخدم الالتزامات التقليدية (Conventional Commits) لإنشاء سجلات التغيير تلقائياً. يجب أن تتخذ كل رسالة التزام شكل `<type>(<scope>): <subject>`."
  },
  {
    "type": "heading",
    "level": 3,
    "text": "أمثلة"
  },
  {
    "type": "bullet_list_item",
    "text": "`feat(button): add secondary variant styling`"
  },
  {
    "type": "bullet_list_item",
    "text": "`fix(modal): prevent scroll lock on unmount`"
  },
  {
    "type": "bullet_list_item",
    "text": "`docs(readme): update installation instructions`"
  },
  {
    "type": "heading",
    "level": 2,
    "text": "عملية طلب السحب (Pull Request)"
  },
  {
    "type": "numbered_list_item",
    "text": "تأكد من إعادة تأسيس فرعك (Rebase) بناءً على أحدث `develop`."
  },
  {
    "type": "numbered_list_item",
    "text": "قم بتشغيل `yarn test` وتأكد من تغطية اختبار بنسبة 100% للملفات الجديدة."
  },
  {
    "type": "numbered_list_item",
    "text": "أرسل طلب السحب واطلب المراجعة من اثنين على الأقل من المشرفين الأساسيين."
  },
  {
    "type": "numbered_list_item",
    "text": "بمجرد الموافقة، قم بدمج (Squash and Merge) فرعك."
  }
];
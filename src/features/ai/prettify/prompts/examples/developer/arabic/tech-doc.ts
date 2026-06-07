export const instructions = `
- يجب الاحتفاظ بالمحتوى المتعلق بالأكواد حرفياً ووضعه داخل كتل مسيجة بـ Markdown.
- يجب أن تكون نقاط نهاية واجهة برمجة التطبيقات (API endpoints) عبارة عن أقسام من المستوى الثالث تتضمن الطريقة (Method) في العنوان.
- يجب تنسيق المعلمات (Parameters) وهيئات الطلبات (request bodies) كجداول أو كقوائم نقطية \`bulletItems\` بخط عريض.
- يجب وضع خطوات التثبيت/الإعداد في \`numberedItems\`.
- لا تستخدم أي رموز تعبيرية (Emojis).
`;

export const example = [
  {
    "heading": "وثائق وحدة واجهة برمجة تطبيقات المستخدم (User API)",
    "level": 1
  },
  {
    "heading": "نظرة عامة",
    "level": 2,
    "content": "تتعامل هذه الوحدة مع جميع العمليات المتعلقة بالمستخدمين، بما في ذلك المصادقة، إدارة الملف الشخصي، وتعيين الأدوار. وتستخدم JWT للمصادقة.\n\n---"
  },
  {
    "heading": "التثبيت",
    "level": 2,
    "numberedItems": [
      "1. **الاستنساخ:** استنسخ المستودع من GitHub.",
      "2. **التثبيت:** قم بتشغيل \`npm install\` لجلب التبعيات.",
      "3. **التكوين:** قم بتعيين \`JWT_SECRET\` في ملف \`.env\` الخاص بك.",
      "4. **التشغيل:** قم بتشغيل \`npm run dev\` لبدء الخادم المحلي."
    ]
  },
  {
    "heading": "نقاط نهاية واجهة برمجة التطبيقات (API Endpoints)",
    "level": 2,
    "content": "---\n"
  },
  {
    "heading": "GET /api/users",
    "level": 3,
    "content": "يجلب قائمة بجميع المستخدمين النشطين في النظام.\n\n> **ملاحظة:** يتطلب صلاحيات المسؤول (Admin)."
  },
  {
    "heading": "معلمات الاستعلام (Query Parameters)",
    "level": 4,
    "content": "| المعلمة | مطلوب | الافتراضي | الوصف |\n| --- | --- | --- | --- |\n| **limit** | لا | 50 | الحد الأقصى لعدد السجلات المراد إرجاعها. |\n| **offset** | لا | 0 | إزاحة ترقيم الصفحات (Pagination offset). |"
  },
  {
    "heading": "مثال على الاستجابة",
    "level": 4,
    "content": "تُرجع \`200 OK\` مع مصفوفة JSON تحتوي على كائنات المستخدمين."
  },
  {
    "heading": "مقتطف كود",
    "level": 3,
    "content": "\`\`\`javascript\nfunction fetchUsers(req, res) {\n  const limit = req.query.limit || 50;\n  const offset = req.query.offset || 0;\n  return db.query('SELECT * FROM users LIMIT ? OFFSET ?', [limit, offset]);\n}\n\`\`\`"
  },
  {
    "heading": "رموز الأخطاء",
    "level": 2,
    "bulletItems": [
      "**401 غير مصرح به (Unauthorized):** رمز JWT مفقود أو غير صالح.",
      "**403 محظور (Forbidden):** المستخدم ليس لديه صلاحيات المسؤول.",
      "**500 خطأ خادم داخلي (Internal Server Error):** فشل الاتصال بقاعدة البيانات."
    ]
  }
];

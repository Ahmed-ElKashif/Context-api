export const instructions = `
- يجب الاحتفاظ بالمحتوى المتعلق بالأكواد حرفياً ووضعه داخل كتل مسيجة بـ Markdown.
- يجب أن تكون نقاط نهاية واجهة برمجة التطبيقات (API endpoints) عبارة عن أقسام من المستوى الثالث تتضمن الطريقة (Method) في العنوان.
- يجب تنسيق المعلمات (Parameters) وهيئات الطلبات (request bodies) كجداول أو كقوائم نقطية \`bulletItems\` بخط عريض.
- يجب وضع خطوات التثبيت/الإعداد في \`numberedItems\`.
- لا تستخدم أي رموز تعبيرية (Emojis).
`;

export const example = [
  {
    "type": "heading",
    "level": 1,
    "text": "وثائق وحدة واجهة برمجة تطبيقات المستخدم (User API)"
  },
  {
    "type": "heading",
    "level": 2,
    "text": "نظرة عامة"
  },
  {
    "type": "paragraph",
    "text": "تتعامل هذه الوحدة مع جميع العمليات المتعلقة بالمستخدمين، بما في ذلك المصادقة، إدارة الملف الشخصي، وتعيين الأدوار. وتستخدم JWT للمصادقة.\n\n---"
  },
  {
    "type": "heading",
    "level": 2,
    "text": "التثبيت"
  },
  {
    "type": "numbered_list_item",
    "text": "**الاستنساخ:** استنسخ المستودع من GitHub."
  },
  {
    "type": "numbered_list_item",
    "text": "**التثبيت:** قم بتشغيل `npm install` لجلب التبعيات."
  },
  {
    "type": "numbered_list_item",
    "text": "**التكوين:** قم بتعيين `JWT_SECRET` في ملف `.env` الخاص بك."
  },
  {
    "type": "numbered_list_item",
    "text": "**التشغيل:** قم بتشغيل `npm run dev` لبدء الخادم المحلي."
  },
  {
    "type": "heading",
    "level": 2,
    "text": "نقاط نهاية واجهة برمجة التطبيقات (API Endpoints)"
  },
  {
    "type": "paragraph",
    "text": "---"
  },
  {
    "type": "heading",
    "level": 3,
    "text": "GET /api/users"
  },
  {
    "type": "paragraph",
    "text": "يجلب قائمة بجميع المستخدمين النشطين في النظام.\n\n> **ملاحظة:** يتطلب صلاحيات المسؤول (Admin)."
  },
  {
    "type": "heading",
    "level": 4,
    "text": "معلمات الاستعلام (Query Parameters)"
  },
  {
    "type": "table",
    "headers": [
      "المعلمة",
      "مطلوب",
      "الافتراضي",
      "الوصف"
    ],
    "rows": [
      [
        "**limit**",
        "لا",
        "50",
        "الحد الأقصى لعدد السجلات المراد إرجاعها."
      ],
      [
        "**offset**",
        "لا",
        "0",
        "إزاحة ترقيم الصفحات (Pagination offset)."
      ]
    ]
  },
  {
    "type": "heading",
    "level": 4,
    "text": "مثال على الاستجابة"
  },
  {
    "type": "paragraph",
    "text": "تُرجع `200 OK` مع مصفوفة JSON تحتوي على كائنات المستخدمين."
  },
  {
    "type": "heading",
    "level": 3,
    "text": "مقتطف كود"
  },
  {
    "type": "code",
    "language": "javascript",
    "text": "function fetchUsers(req, res) {\n  const limit = req.query.limit || 50;\n  const offset = req.query.offset || 0;\n  return db.query('SELECT * FROM users LIMIT ? OFFSET ?', [limit, offset]);\n}"
  },
  {
    "type": "heading",
    "level": 2,
    "text": "رموز الأخطاء"
  },
  {
    "type": "bullet_list_item",
    "text": "**401 غير مصرح به (Unauthorized):** رمز JWT مفقود أو غير صالح."
  },
  {
    "type": "bullet_list_item",
    "text": "**403 محظور (Forbidden):** المستخدم ليس لديه صلاحيات المسؤول."
  },
  {
    "type": "bullet_list_item",
    "text": "**500 خطأ خادم داخلي (Internal Server Error):** فشل الاتصال بقاعدة البيانات."
  }
];

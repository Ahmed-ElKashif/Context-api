export const instructions = `
- 🔴 هام جداً: قم بهيكلة المستند كمرجع واجهة برمجة تطبيقات (API Reference).
- استخدم المستوى 1 لعنوان نقطة النهاية.
- استخدم المستوى 2 لرؤوس الطلب، معلمات الاستعلام، وتنسيقات الاستجابة.
- استخدم الكتل البرمجية المسيجة لحمولات JSON.
- لا تستخدم أي رموز تعبيرية (emojis).
`;

export const example = [
  {
    "type": "heading",
    "level": 1,
    "text": "مرجع واجهة برمجة التطبيقات: إنشاء مساحة عمل جديدة"
  },
  {
    "type": "heading",
    "level": 2,
    "text": "نقطة النهاية (Endpoint)"
  },
  {
    "type": "paragraph",
    "text": "**POST** `/api/v2/workspaces`"
  },
  {
    "type": "heading",
    "level": 2,
    "text": "الوصف"
  },
  {
    "type": "paragraph",
    "text": "يُنشئ مساحة عمل معزولة جديدة للفريق. سيتم تعيين المستخدم الذي يقدم الطلب تلقائياً لدور `OWNER` لمساحة العمل الجديدة."
  },
  {
    "type": "heading",
    "level": 2,
    "text": "رؤوس الطلب (Request Headers)"
  },
  {
    "type": "bullet_list_item",
    "text": "Authorization:** Bearer <token> (مطلوب)"
  },
  {
    "type": "bullet_list_item",
    "text": "Content-Type:** application/json (مطلوب)"
  },
  {
    "type": "heading",
    "level": 2,
    "text": "جسم الطلب (Request Body)"
  },
  {
    "type": "code",
    "language": "json",
    "text": "{\n  \"name\": \"صندوق رمل الهندسة\",\n  \"plan_tier\": \"enterprise\",\n  \"allow_guests\": false\n}"
  },
  {
    "type": "heading",
    "level": 2,
    "text": "الاستجابة (201 Created)"
  },
  {
    "type": "code",
    "language": "json",
    "text": "{\n  \"id\": \"ws_9a8b7c6d\",\n  \"name\": \"صندوق رمل الهندسة\",\n  \"created_at\": \"2026-10-15T14:30:00Z\"\n}"
  }
];
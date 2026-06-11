export const instructions = `
- 🔴 هام جداً: قم بهيكلة المستند كمرجع واجهة برمجة تطبيقات (API Reference).
- استخدم المستوى 1 لعنوان نقطة النهاية.
- استخدم المستوى 2 لرؤوس الطلب، معلمات الاستعلام، وتنسيقات الاستجابة.
- استخدم الكتل البرمجية المسيجة لحمولات JSON.
- لا تستخدم أي رموز تعبيرية (emojis).
`;

export const example = [
  { "heading": "مرجع واجهة برمجة التطبيقات: إنشاء مساحة عمل جديدة", "level": 1 },
  { "heading": "نقطة النهاية (Endpoint)", "level": 2, "content": "**POST** `/api/v2/workspaces`" },
  { "heading": "الوصف", "level": 2, "content": "يُنشئ مساحة عمل معزولة جديدة للفريق. سيتم تعيين المستخدم الذي يقدم الطلب تلقائياً لدور `OWNER` لمساحة العمل الجديدة." },
  { "heading": "رؤوس الطلب (Request Headers)", "level": 2, "bulletItems": ["**Authorization:** Bearer <token> (مطلوب)", "**Content-Type:** application/json (مطلوب)"] },
  { "heading": "جسم الطلب (Request Body)", "level": 2, "content": "\`\`\`json\n{\n  \"name\": \"صندوق رمل الهندسة\",\n  \"plan_tier\": \"enterprise\",\n  \"allow_guests\": false\n}\n\`\`\`" },
  { "heading": "الاستجابة (201 Created)", "level": 2, "content": "\`\`\`json\n{\n  \"id\": \"ws_9a8b7c6d\",\n  \"name\": \"صندوق رمل الهندسة\",\n  \"created_at\": \"2026-10-15T14:30:00Z\"\n}\n\`\`\`" }
];
export const instructions = `
- 🔴 هام جداً: قم بهيكلة المستند ليمثل مخطط قاعدة بيانات (Database Schema)، أو حمولة JSON، أو نموذج بيانات.
- استخدم المستوى الأول (Level 1) لاسم قاعدة البيانات أو النظام.
- استخدم المستوى الثاني (Level 2) لجداول معينة، أو مجموعات (Collections)، أو واجهات (Interfaces).
- استخدم \`bulletItems\` لسرد الأعمدة أو الحقول. نسقها كالتالي: "**اسم الحقل** (\`النوع\`): الوصف".
- حافظ على جميع أنواع البيانات، القيود (مثل NOT NULL, PRIMARY KEY)، واصطلاحات التسمية الدقيقة حرفياً كما هي.
- لا تستخدم أي رموز تعبيرية (Emojis).
`;

export const example = [
  {
    "heading": "مخطط قاعدة بيانات التجارة الإلكترونية",
    "level": 1
  },
  {
    "heading": "نظرة عامة",
    "level": 2,
    "content": "يحدد هذا المخطط الجداول الأساسية المطلوبة لإدارة المستخدمين ومعالجة الطلبات.\n\n---"
  },
  {
    "heading": "جدول المستخدمين (Users Table)",
    "level": 2,
    "bulletItems": [
      "**id** (\`UUID\`): مفتاح أساسي (Primary Key). معرف فريد للمستخدم.",
      "**email** (\`VARCHAR 255\`): فريد (Unique). عنوان البريد الإلكتروني للمستخدم.",
      "**password_hash** (\`VARCHAR 255\`): كلمة مرور مشفرة باستخدام Bcrypt.",
      "**created_at** (\`TIMESTAMP\`): الافتراضي \`CURRENT_TIMESTAMP\`."
    ]
  },
  {
    "heading": "جدول الطلبات (Orders Table)",
    "level": 2,
    "bulletItems": [
      "**id** (\`UUID\`): مفتاح أساسي.",
      "**user_id** (\`UUID\`): مفتاح خارجي (Foreign Key) يشير إلى \`Users.id\`.",
      "**total_amount** (\`DECIMAL 10,2\`): التكلفة الإجمالية للطلب.",
      "**status** (\`ENUM\`): الحالات 'PENDING', 'SHIPPED', 'DELIVERED', أو 'CANCELLED'."
    ]
  },
  {
    "heading": "العلاقات",
    "level": 2,
    "content": "> **ملاحظة:** يمكن أن يمتلك المستخدم عدة طلبات (واحد إلى متعدد). ينتمي الطلب إلى مستخدم واحد فقط."
  }
];

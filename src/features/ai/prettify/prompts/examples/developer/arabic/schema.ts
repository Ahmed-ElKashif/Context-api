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
    "type": "heading",
    "level": 1,
    "text": "مخطط قاعدة بيانات التجارة الإلكترونية"
  },
  {
    "type": "heading",
    "level": 2,
    "text": "نظرة عامة"
  },
  {
    "type": "paragraph",
    "text": "يحدد هذا المخطط الجداول الأساسية المطلوبة لإدارة المستخدمين ومعالجة الطلبات.\n\n---"
  },
  {
    "type": "heading",
    "level": 2,
    "text": "جدول المستخدمين (Users Table)"
  },
  {
    "type": "bullet_list_item",
    "text": "**id** (`UUID`): مفتاح أساسي (Primary Key). معرف فريد للمستخدم."
  },
  {
    "type": "bullet_list_item",
    "text": "**Email** (`VARCHAR 255`): فريد (Unique). عنوان البريد الإلكتروني للمستخدم."
  },
  {
    "type": "bullet_list_item",
    "text": "**password_hash** (`VARCHAR 255`): كلمة مرور مشفرة باستخدام Bcrypt."
  },
  {
    "type": "bullet_list_item",
    "text": "**Created_at** (`TIMESTAMP`): الافتراضي `CURRENT_TIMESTAMP`."
  },
  {
    "type": "heading",
    "level": 2,
    "text": "جدول الطلبات (Orders Table)"
  },
  {
    "type": "bullet_list_item",
    "text": "**id** (`UUID`): مفتاح أساسي."
  },
  {
    "type": "bullet_list_item",
    "text": "**user_id** (`UUID`): مفتاح خارجي (Foreign Key) يشير إلى `Users.id`."
  },
  {
    "type": "bullet_list_item",
    "text": "**total_amount** (`DECIMAL 10,2`): التكلفة الإجمالية للطلب."
  },
  {
    "type": "bullet_list_item",
    "text": "**status** (`ENUM`): الحالات 'PENDING', 'SHIPPED', 'DELIVERED', أو 'CANCELLED'."
  },
  {
    "type": "heading",
    "level": 2,
    "text": "العلاقات"
  },
  {
    "type": "quote",
    "text": "**ملاحظة:** يمكن أن يمتلك المستخدم عدة طلبات (واحد إلى متعدد). ينتمي الطلب إلى مستخدم واحد فقط."
  }
];

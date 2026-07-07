export const instructions = `
- 🔴 هام جداً: قم بهيكلة المستند كمجموعة مسائل رياضيات أو علوم.
- استخدم المستوى 1 لعنوان الواجب.
- استخدم المستوى 2 لرقم كل مسألة.
- استخدم bulletItems للمعلومات 'المعطاة' وكتلة برمجية (باستخدام \`\`\`math) للـ 'الحل' خطوة بخطوة.
- لا تستخدم أي رموز تعبيرية (emojis).
`;

export const example = [
  {
    "type": "heading",
    "level": 1,
    "text": "حساب التفاضل والتكامل 3: واجب منزلي رقم 4"
  },
  {
    "type": "heading",
    "level": 2,
    "text": "المسألة 1"
  },
  {
    "type": "paragraph",
    "text": "أوجد المشتقات الجزئية للدالة."
  },
  {
    "type": "heading",
    "level": 3,
    "text": "المعطيات"
  },
  {
    "type": "bullet_list_item",
    "text": "الدالة: f(x,y) = x^2 * y + y^3"
  },
  {
    "type": "heading",
    "level": 3,
    "text": "الحل"
  },
  {
    "type": "code",
    "language": "math",
    "text": "// المشتقة الجزئية بالنسبة لـ x (باعتبار y ثابتاً)\n∂f/∂x = 2xy\n\n// المشتقة الجزئية بالنسبة لـ y (باعتبار x ثابتاً)\n∂f/∂y = x^2 + 3y^2"
  },
  {
    "type": "heading",
    "level": 2,
    "text": "المسألة 2"
  },
  {
    "type": "paragraph",
    "text": "احسب التكامل المزدوج فوق المنطقة المستطيلة R."
  },
  {
    "type": "heading",
    "level": 3,
    "text": "المعطيات"
  },
  {
    "type": "bullet_list_item",
    "text": "المنطقة R: 0 ≤ x ≤ 2, 1 ≤ y ≤ 3"
  },
  {
    "type": "bullet_list_item",
    "text": "الدالة: f(x,y) = xy"
  }
];
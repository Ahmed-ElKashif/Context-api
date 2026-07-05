export const instructions = `
- 🔴 هام جداً: الأدوار الوظيفية، الدرجات العلمية، والمشاريع الهامة يجب أن تكون أقساماً من المستوى الثالث (Level 3).
- يجب وضع اسم الشركة أو الجامعة والتواريخ في نص المستوى الثالث (\`content\`).
- الإنجازات والمسؤوليات يجب وضعها في قوائم نقطية \`bulletItems\` تحت الدور الوظيفي.
- يجب تجميع المهارات والشهادات كـ \`bulletItems\`.
- استخدم الخط العريض **bold** لإبراز المصطلحات الرئيسية.
- لا تستخدم أي رموز تعبيرية (Emojis).
`;

export const example = [
  {
    "type": "heading",
    "level": 1,
    "text": "أحمد محمود"
  },
  {
    "type": "heading",
    "level": 2,
    "text": "معلومات الاتصال"
  },
  {
    "type": "paragraph",
    "text": "ahmed.m@email.com | (055) 123-4567 | الرياض، المملكة العربية السعودية | linkedin.com/in/ahmedm\n\n---"
  },
  {
    "type": "heading",
    "level": 2,
    "text": "الملخص المهني"
  },
  {
    "type": "paragraph",
    "text": "مهندس برمجيات أول يتمتع بدافع قوي وخبرة تزيد عن 8 سنوات في تصميم البنى التحتية الخلفية القابلة للتوسع وقيادة فرق العمل الرشيقة لتقديم حلول مؤسسية قوية."
  },
  {
    "type": "heading",
    "level": 2,
    "text": "الخبرة المهنية"
  },
  {
    "type": "paragraph",
    "text": "---"
  },
  {
    "type": "heading",
    "level": 3,
    "text": "مهندس برمجيات أول"
  },
  {
    "type": "paragraph",
    "text": "**شركة Acme للتقنية** | يناير 2020 - الحاضر"
  },
  {
    "type": "bullet_list_item",
    "text": "**هندسة النظم:** تصميم ونشر منصة خدمات مصغرة باستخدام Node.js و AWS، تخدم أكثر من 5 ملايين طلب يومياً."
  },
  {
    "type": "bullet_list_item",
    "text": "**القيادة:** توجيه فريق مكون من 5 مهندسين مبتدئين وتأسيس أفضل ممارسات مراجعة الأكواد."
  },
  {
    "type": "bullet_list_item",
    "text": "**التحسين:** تقليل زمن استجابة واجهة برمجة التطبيقات (API) بنسبة 40% عبر تحسين استعلامات قاعدة البيانات."
  },
  {
    "type": "heading",
    "level": 3,
    "text": "مهندس برمجيات II"
  },
  {
    "type": "paragraph",
    "text": "**شركة الحلول المبتكرة** | مايو 2018 - ديسمبر 2019"
  },
  {
    "type": "bullet_list_item",
    "text": "تطوير مكونات واجهة مستخدم تفاعلية باستخدام React و Redux."
  },
  {
    "type": "bullet_list_item",
    "text": "دمج بوابات دفع خارجية (Stripe) مما أدى إلى زيادة المبيعات بنسبة 15%."
  },
  {
    "type": "heading",
    "level": 2,
    "text": "التعليم"
  },
  {
    "type": "paragraph",
    "text": "---"
  },
  {
    "type": "heading",
    "level": 3,
    "text": "بكالوريوس علوم الحاسب"
  },
  {
    "type": "paragraph",
    "text": "**جامعة الملك سعود** | التخرج: مايو 2018"
  },
  {
    "type": "bullet_list_item",
    "text": "المعدل التراكمي: 4.8/5.0"
  },
  {
    "type": "bullet_list_item",
    "text": "مشروع التخرج: روبوت مستقل يعتمد على الذكاء الاصطناعي لتخطيط المسارات."
  },
  {
    "type": "heading",
    "level": 2,
    "text": "المهارات والشهادات"
  },
  {
    "type": "paragraph",
    "text": "---"
  },
  {
    "type": "bullet_list_item",
    "text": "**لغات البرمجة:** TypeScript, Python, Go, SQL"
  },
  {
    "type": "bullet_list_item",
    "text": "**أطر العمل:** React, Node.js, Express, Django"
  },
  {
    "type": "bullet_list_item",
    "text": "**الشهادات التقنية:** AWS Certified Solutions Architect (2023)"
  }
];

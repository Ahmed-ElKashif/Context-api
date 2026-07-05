export const instructions = `
- 🔴 هام جداً: قم بتنظيم المستند كقائمة تعبئة (Packing List) مصنفة.
- استخدم المستوى الأول (Level 1) لاسم الرحلة أو عنوان القائمة.
- استخدم المستوى الثاني (Level 2) للفئات المنطقية (مثل: "الملابس"، "أدوات العناية الشخصية"، "الإلكترونيات"، "المستندات").
- استخدم \`numberedItems\` مقترنة بصناديق اختيار ماركداون (مثل: "[ ] عنصر") لإنشاء قائمة تحقق وظيفية.
- قم بإبراز العناصر الحاسمة (مثل جوازات السفر أو الأدوية) باستخدام النص العريض (Bold).
- لا تستخدم أي رموز تعبيرية (Emojis).
`;

export const example = [
  {
    "type": "heading",
    "level": 1,
    "text": "قائمة التعبئة: رحلة ٧ أيام إلى اليابان"
  },
  {
    "type": "heading",
    "level": 2,
    "text": "المستندات والأساسيات"
  },
  {
    "type": "numbered_list_item",
    "text": "١. [ ] **جواز السفر (تحقق من تاريخ الانتهاء!)**"
  },
  {
    "type": "numbered_list_item",
    "text": "٢. [ ] مسار الرحلة وتذاكر الصعود إلى الطائرة (نسخ مطبوعة)."
  },
  {
    "type": "numbered_list_item",
    "text": "٣. [ ] طلب صرف بطاقة JR Pass."
  },
  {
    "type": "numbered_list_item",
    "text": "٤. [ ] تفاصيل تأمين السفر."
  },
  {
    "type": "numbered_list_item",
    "text": "٥. [ ] بطاقات ائتمان دولية وبعض الين الياباني النقدي."
  },
  {
    "type": "heading",
    "level": 2,
    "text": "الملابس"
  },
  {
    "type": "numbered_list_item",
    "text": "١. [ ] ٧ قمصان."
  },
  {
    "type": "numbered_list_item",
    "text": "٢. [ ] بنطلونان جينز/قماش."
  },
  {
    "type": "numbered_list_item",
    "text": "٣. [ ] سترة مطر خفيفة الوزن."
  },
  {
    "type": "numbered_list_item",
    "text": "٤. [ ] ٨ أزواج من الملابس الداخلية والجوارب."
  },
  {
    "type": "numbered_list_item",
    "text": "٥. [ ] **حذاء مشي مريح (معتاد عليه)**."
  },
  {
    "type": "heading",
    "level": 2,
    "text": "أدوات العناية الشخصية"
  },
  {
    "type": "numbered_list_item",
    "text": "١. [ ] فرشاة أسنان ومعجون أسنان بحجم مناسب للسفر."
  },
  {
    "type": "numbered_list_item",
    "text": "٢. [ ] مزيل عرق."
  },
  {
    "type": "numbered_list_item",
    "text": "٣. [ ] واقي شمس."
  },
  {
    "type": "numbered_list_item",
    "text": "٤. [ ] **أدوية بوصفة طبية (في عبواتها الأصلية)**."
  },
  {
    "type": "numbered_list_item",
    "text": "٥. [ ] إسعافات أولية أساسية (بلاستر، إيبوبروفين)."
  },
  {
    "type": "heading",
    "level": 2,
    "text": "الإلكترونيات"
  },
  {
    "type": "numbered_list_item",
    "text": "١. [ ] هاتف ذكي."
  },
  {
    "type": "numbered_list_item",
    "text": "٢. [ ] محول طاقة عالمي (متوافق مع النوع A)."
  },
  {
    "type": "numbered_list_item",
    "text": "٣. [ ] بنك طاقة (Power Bank) عالي السعة."
  },
  {
    "type": "numbered_list_item",
    "text": "٤. [ ] كابلات شحن لجميع الأجهزة."
  },
  {
    "type": "numbered_list_item",
    "text": "٥. [ ] سماعات رأس عازلة للضوضاء للرحلة."
  }
];

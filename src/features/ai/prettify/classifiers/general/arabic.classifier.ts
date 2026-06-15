import { DocumentMetadata } from '../../document-classifier'

export class GeneralArabicClassifier {
  static classify(text: string, lowerText: string): DocumentMetadata | null {
    const patterns: string[] = []
    const detectedLanguage = 'arabic'

    // Recipe/Procedure detection
    const isRecipe =
      /(مكونات|مقادير|تعليمات|وقت التحضير|وقت الطبخ|يكفي لـ|ملعقة|ملعقة صغيرة|كوب|أكواب)/.test(lowerText)

    if (isRecipe) {
      if (/(مكونات|مقادير)/.test(lowerText)) patterns.push('Ingredients')
      if (/(تعليمات|خطوات|طريقة العمل)/.test(lowerText)) patterns.push('Steps')
      return { detectedType: 'Recipe/Procedure', detectedLanguage, patterns }
    }

    // Email Thread / Chat Log detection
    const isEmail =
      /(من:|إلى:|الموضوع:|التاريخ:|أُرسل:|نسخة:|نسخة مخفية:)/.test(lowerText) ||
      /@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/.test(text)

    if (isEmail) {
      if (/(من:|إلى:|أُرسل:)/.test(lowerText)) patterns.push('Headers')
      if (/(الموضوع:)/.test(lowerText)) patterns.push('Subject')
      return { detectedType: 'Email Thread', detectedLanguage, patterns }
    }

    // Financial / Inventory Statement (Excel typically)
    const isFinancial =
      /(ميزانية|بيان الدخل|تدفق نقدي|دفتر الأستاذ|مخزون|سجل|الربع الأول|الربع الثاني|الربع الثالث|الربع الرابع)/.test(lowerText)

    if (isFinancial) {
      if (/(الربع الأول|الربع الثاني|الربع الثالث|الربع الرابع)/.test(lowerText)) patterns.push('Quarters')
      if (/(إيرادات|نفقات|ربح|خسارة)/.test(lowerText)) patterns.push('Financials')
      return { detectedType: 'Financial Statement', detectedLanguage, patterns }
    }

    // Travel Itinerary detection
    const isTravelItinerary =
      /(مسار رحلة|رحلة طيران|حجز فندق|رقم التأكيد|تسجيل الدخول|مغادرة|وصول|وقت الصعود|مبنى|بوابة)/.test(lowerText)

    if (isTravelItinerary) {
      patterns.push('Travel Plans')
      return { detectedType: 'Travel Itinerary', detectedLanguage, patterns }
    }

    // Workout Plan detection
    const isWorkoutPlan =
      /(تمرين|روتين لياقة|مجموعات|تكرارات|راحة|أثقال|كارديو|إحماء|تبريد)/.test(lowerText)

    if (isWorkoutPlan) {
      patterns.push('Fitness Schedule')
      return { detectedType: 'Workout Plan', detectedLanguage, patterns }
    }

    // Event Plan detection
    const isEventPlan =
      /(خطة فعالية|قائمة المدعوين|تأكيد حضور|مكان|تقديم طعام|قواعد اللباس|ترفيه|مخطط جلوس|تخطيط حفلة)/.test(lowerText)

    if (isEventPlan) {
      patterns.push('Event Logistics')
      return { detectedType: 'Event Plan', detectedLanguage, patterns }
    }

    // Personal Budget detection
    const isPersonalBudget =
      /(ميزانية شخصية|ميزانية شهرية|دخل|نفقات|هدف توفير|تكاليف ثابتة|تكاليف متغيرة|بقالة|مرافق|دخل متاح)/.test(lowerText) &&
      !isFinancial

    if (isPersonalBudget) {
      patterns.push('Household Finance')
      return { detectedType: 'Personal Budget', detectedLanguage, patterns }
    }

    // To-Do List detection
    const isTodoList =
      /(قائمة مهام|مهام يومية|قائمة تحقق|مشاوير|أولويات|قيد الانتظار|مكتمل|تذكيرات)/.test(lowerText) &&
      !isEventPlan

    if (isTodoList) {
      patterns.push('Task Tracking')
      return { detectedType: 'To-Do List', detectedLanguage, patterns }
    }

    // Cover Letter detection
    const isCoverLetter =
      /(خطاب تغطية|مدير التوظيف|طلب توظيف|المخلص|سيرة ذاتية مرفقة|اهتمام مبدئي|مؤهلات)/.test(lowerText)

    if (isCoverLetter) {
      patterns.push('Job Application')
      return { detectedType: 'Cover Letter', detectedLanguage, patterns }
    }

    // Journal Entry detection
    const isJournalEntry =
      /(مذكراتي العزيزة|إدخال يوميات|أفكار|مشاعر|تأملات|كان اليوم|ممتن لـ|مزاج)/.test(lowerText)

    if (isJournalEntry) {
      patterns.push('Personal Reflection')
      return { detectedType: 'Journal Entry', detectedLanguage, patterns }
    }

    // Packing List detection
    const isPackingList =
      /(قائمة تعبئة|تجهيز للإجازة|أمتعة|حقيبة يد|أدوات عناية شخصية|ملابس|محولات|شواحن|جواز سفر|أساسيات السفر)/.test(lowerText) &&
      !isTravelItinerary

    if (isPackingList) {
      patterns.push('Travel Prep')
      return { detectedType: 'Packing List', detectedLanguage, patterns }
    }

    // Product/Media Review detection
    const isReview =
      /(مراجعة منتج|مراجعة كتاب|مراجعة فيلم|تقييم|إيجابيات|سلبيات|حكم نهائي|أوصي به بشدة|يستحق السعر|مخيب للآمال)/.test(lowerText)

    if (isReview) {
      patterns.push('Opinion/Critique')
      return { detectedType: 'Product/Media Review', detectedLanguage, patterns }
    }

    // Complaint Letter detection
    const isComplaintLetter =
      /(شكوى|خدمة عملاء|غير راضٍ|غير مقبول|استرداد|تعويض|تصعيد|خدمة سيئة|معيب|مدير)/.test(lowerText)

    if (isComplaintLetter) {
      patterns.push('Customer Grievance')
      return { detectedType: 'Complaint Letter', detectedLanguage, patterns }
    }

    // Newsletter detection
    const isNewsletter =
      /(رسالة إخبارية|تحديثات|ملخص شهري|ما الجديد|أحداث قادمة|إلغاء الاشتراك|مشترك|مقال مميز|مجتمع)/.test(lowerText)

    if (isNewsletter) {
      patterns.push('Broadcast Comm')
      return { detectedType: 'Newsletter', detectedLanguage, patterns }
    }

    // Personal Health Record detection
    const isHealthRecord =
      /(سجل صحي شخصي|حساسية|أدوية حالية|فصيلة الدم|جهة اتصال للطوارئ|تطعيمات|تاريخ طبي|مواعيد الطبيب)/.test(lowerText)

    if (isHealthRecord) {
      patterns.push('Personal Medical Data')
      return { detectedType: 'Personal Health Record', detectedLanguage, patterns }
    }

    // Lease/Rental Agreement detection
    const isLeaseAgreement =
      /(عقد إيجار|اتفاقية إيجار|مستأجر|مالك العقار|وديعة تأمين|إيجار شهري|تأجير من الباطن|إخلاء|سياسة الحيوانات الأليفة|تشمل المرافق)/.test(lowerText)

    if (isLeaseAgreement) {
      patterns.push('Housing Contract')
      return { detectedType: 'Lease/Rental Agreement', detectedLanguage, patterns }
    }

    // General fallback
    return { detectedType: 'General Document', detectedLanguage, patterns: ['Standard Flow'] }
  }
}

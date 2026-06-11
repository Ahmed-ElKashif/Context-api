import { DocumentMetadata } from '../../document-classifier'

export class ProfessionalArabicClassifier {
  static classify(text: string, lowerText: string): DocumentMetadata | null {
    const patterns: string[] = []
    const detectedLanguage = 'arabic'

    // Meeting Notes detection
    const isMeetingNotes =
      /(اجتماع|أجندة|محضر|حضور|عناصر العمل|قرارات)/.test(lowerText) ||
      /(مهام|مهمة)/.test(lowerText)

    if (isMeetingNotes) {
      if (/(عناصر العمل|مهام|مهمة)/.test(lowerText)) patterns.push('Action Items')
      if (/(حضور|مشاركين)/.test(lowerText)) patterns.push('Attendees')
      return { detectedType: 'Meeting Notes', detectedLanguage, patterns }
    }

    // Legal Document detection
    const isLegalDoc =
      /(اتفاقية|عقد|بند|طرف|بموجب|الشروط والأحكام|المسؤولية|تعويض)/.test(lowerText)

    if (isLegalDoc) {
      if (/(بند|مادة|قسم)/.test(lowerText)) patterns.push('Clauses')
      if (/(شروط|تعريفات)/.test(lowerText)) patterns.push('Definitions')
      return { detectedType: 'Legal Document', detectedLanguage, patterns }
    }

    // Resume / CV detection
    const isResume =
      /(سيرة ذاتية|خبرة عمل|تعليم|مهارات|شهادات|مراجع)/.test(lowerText)

    if (isResume) {
      if (/(خبرة|تاريخ التوظيف|سجل العمل)/.test(lowerText)) patterns.push('Work Experience')
      if (/(تعليم|درجة علمية|جامعة|كلية)/.test(lowerText)) patterns.push('Education')
      return { detectedType: 'Resume', detectedLanguage, patterns }
    }

    // Invoice / Receipt detection
    const isInvoice =
      /(فاتورة|إيصال|مفوتر إلى|المبلغ الإجمالي|المجموع الفرعي|ضريبة|الرصيد المستحق|شروط الدفع)/.test(lowerText) &&
      /(دولار|يورو|جنيه|ريال|درهم|دينار|ليرة|\$|€|£|usd|eur|gbp)/.test(lowerText)

    if (isInvoice) {
      if (/(إجمالي|المجموع الفرعي|الرصيد المستحق)/.test(lowerText)) patterns.push('Totals')
      if (/(مفوتر إلى|شحن إلى)/.test(lowerText)) patterns.push('Billing Info')
      return { detectedType: 'Invoice', detectedLanguage, patterns }
    }

    // Report / Whitepaper detection
    const isReport =
      /(ملخص تنفيذي|منهجية|مقدمة|خاتمة|نتائج|تحليل|مستخلص)/.test(lowerText) &&
      !/\\b(api|endpoint|swagger|openapi|changelog|readme|const|let|var|function|class|def|import|export|public|private)\\b/.test(lowerText) && !isMeetingNotes

    if (isReport) {
      if (/(ملخص تنفيذي|مستخلص)/.test(lowerText)) patterns.push('Summary')
      if (/(منهجية|نتائج)/.test(lowerText)) patterns.push('Analysis')
      return { detectedType: 'Report', detectedLanguage, patterns }
    }

    // Business Proposal detection
    const isBusinessProposal =
      /(مقترح عمل|ملخص تنفيذي|أهداف المشروع|جدول زمني|ميزانية|مخرجات|أصحاب المصلحة)/.test(lowerText) &&
      !isInvoice

    if (isBusinessProposal) {
      if (/(ميزانية|جدول زمني)/.test(lowerText)) patterns.push('Project Logistics')
      if (/(ملخص تنفيذي|مخرجات)/.test(lowerText)) patterns.push('Business Planning')
      return { detectedType: 'Business Proposal', detectedLanguage, patterns }
    }

    // Marketing Brief detection
    const isMarketingBrief =
      /(ملخص تسويقي|الجمهور المستهدف|الرسائل الرئيسية|أهداف الحملة|تخصيص الميزانية|قنوات التسويق|شخصية المشتري)/.test(lowerText)

    if (isMarketingBrief) {
      patterns.push('Marketing Strategy')
      return { detectedType: 'Marketing Brief', detectedLanguage, patterns }
    }

    // Interview Feedback detection
    const isInterviewFeedback =
      /(ملاحظات المقابلة|مرشح|نقاط القوة|نقاط الضعف|توظيف|عدم توظيف|مقابلة فنية|توافق ثقافي)/.test(lowerText)

    if (isInterviewFeedback) {
      patterns.push('HR Review')
      return { detectedType: 'Interview Feedback', detectedLanguage, patterns }
    }

    // Pitch Deck detection
    const isPitchDeck =
      /(عرض تقديمي|شريحة \d+|المشكلة|الحل|حجم السوق|ميزة تنافسية|نموذج العمل|الوصول للسوق)/.test(lowerText)

    if (isPitchDeck) {
      patterns.push('Slide Outline')
      return { detectedType: 'Pitch Deck', detectedLanguage, patterns }
    }

    // Medical Report detection
    const isMedicalReport =
      /(مريض|تشخيص|أعراض|علاج|دواء|علامات حيوية|ضغط الدم|معدل ضربات القلب|سريري|نتائج المختبر)/.test(lowerText)

    if (isMedicalReport) {
      patterns.push('Clinical Data')
      return { detectedType: 'Medical Report', detectedLanguage, patterns }
    }

    // Project Roadmap detection
    const isProjectRoadmap =
      /(خارطة طريق|معالم|الربع الأول|الربع الثاني|الربع الثالث|الربع الرابع|سباق|مخرجات|مرحلة ١|مرحلة ٢|تبعيات|تراكم الأعمال)/.test(lowerText) &&
      !/\\b(balance sheet|income statement|cash flow|ledger|inventory|roster|q1|q2|q3|q4|ytd)\\b/.test(lowerText)

    if (isProjectRoadmap) {
      patterns.push('Project Milestones')
      return { detectedType: 'Project Roadmap', detectedLanguage, patterns }
    }

    // Standard Operating Procedure (SOP) detection
    const isSOP =
      /(إجراءات التشغيل القياسية|إجراء تشغيلي|خطوة بخطوة|إرشادات|الغرض|النطاق|المسؤوليات|مراقبة الوثائق)/.test(lowerText) &&
      !isMedicalReport

    if (isSOP) {
      patterns.push('Procedural Steps')
      return { detectedType: 'Standard Operating Procedure', detectedLanguage, patterns }
    }

    // Internal Memo detection
    const isInternalMemo =
      /(مذكرة|مذكرة داخلية|إلى:|من:|الموضوع:|التاريخ:|تحديث داخلي|على مستوى الشركة)/.test(lowerText) &&
      !isBusinessProposal

    if (isInternalMemo) {
      patterns.push('Corporate Comm')
      return { detectedType: 'Internal Memo', detectedLanguage, patterns }
    }

    // Expense Report detection
    const isExpenseReport =
      /(تقرير النفقات|استرداد النفقات|من حر مال|الإيصالات المرفقة|فئة|متكبدة|المبلغ المستحق للموظف)/.test(lowerText)

    if (isExpenseReport) {
      patterns.push('Itemized Expenses')
      return { detectedType: 'Expense Report', detectedLanguage, patterns }
    }

    // Performance Review detection
    const isPerformanceReview =
      /(مراجعة الأداء|تقييم|مجالات التحسين|الكفاءات الأساسية|الإنجازات|أهداف المراجعة القادمة|يفوق التوقعات)/.test(lowerText)

    if (isPerformanceReview) {
      patterns.push('Employee Evaluation')
      return { detectedType: 'Performance Review', detectedLanguage, patterns }
    }

    // SWOT Analysis detection
    const isSwot =
      /(تحليل نقاط القوة والضعف|نقاط القوة|نقاط الضعف|الفرص|التهديدات|عوامل داخلية|عوامل خارجية|تحليل استراتيجي|swot)/.test(lowerText) &&
      !isBusinessProposal

    if (isSwot) {
      patterns.push('Strategic Framework')
      return { detectedType: 'SWOT Analysis', detectedLanguage, patterns }
    }

    // Cost-Benefit Analysis detection
    const isCostBenefit =
      /(تحليل التكلفة والفائدة|عائد الاستثمار|صافي القيمة الحالية|فترة الاسترداد|فوائد غير ملموسة|تكلفة الفرصة البديلة)/.test(lowerText)

    if (isCostBenefit) {
      patterns.push('Financial Justification')
      return { detectedType: 'Cost-Benefit Analysis', detectedLanguage, patterns }
    }

    // Service Level Agreement (SLA) detection
    const isSLA =
      /(اتفاقية مستوى الخدمة|وقت التشغيل|وقت الاستجابة|وقت الحل|غرامات|أرصدة الخدمة|توفر|مصفوفة التصعيد|sla)/.test(lowerText)

    if (isSLA) {
      patterns.push('Service Guarantees')
      return { detectedType: 'Service Level Agreement', detectedLanguage, patterns }
    }

    // Employee Handbook / Policy detection
    const isEmployeeHandbook =
      /(دليل الموظف|قواعد السلوك|سياسة الشركة|سياسة الإجازات|قواعد اللباس|مكافحة التحرش|سلامة مكان العمل|نظرة عامة على المزايا)/.test(lowerText)

    if (isEmployeeHandbook) {
      patterns.push('Corporate Rules')
      return { detectedType: 'Employee Handbook', detectedLanguage, patterns }
    }

    // Job Description detection
    const isJobDescription =
      /(وصف وظيفي|مسؤوليات الدور|مؤهلات|متطلبات|من الجيد أن تمتلك|تقديم التقارير إلى|واجبات رئيسية|نطاق الراتب|مزايا)/.test(lowerText)

    if (isJobDescription) {
      patterns.push('Role Definition')
      return { detectedType: 'Job Description', detectedLanguage, patterns }
    }

    // Onboarding Checklist detection
    const isOnboarding =
      /(قائمة مراجعة الإعداد|موظف جديد|الأسبوع الأول|أول ٣٠ يوم|إعداد تقنية المعلومات|أوراق الموارد البشرية|بريد الترحيب|توجيه|جدول تدريب)/.test(lowerText) &&
      !isSOP

    if (isOnboarding) {
      patterns.push('New Hire Steps')
      return { detectedType: 'Onboarding Checklist', detectedLanguage, patterns }
    }

    // Sales Playbook detection
    const isSalesPlaybook =
      /(دليل المبيعات|التعامل مع الاعتراضات|مكالمات باردة|نص المبيعات|أسئلة الاكتشاف|تقنيات الإغلاق|شخصية المشتري|عرض القيمة)/.test(lowerText)

    if (isSalesPlaybook) {
      patterns.push('Sales Strategy')
      return { detectedType: 'Sales Playbook', detectedLanguage, patterns }
    }

    // Case Study detection
    const isCaseStudy =
      /(دراسة حالة|التحدي|الحل|النتائج|قصة نجاح|مقاييس رئيسية|عائد الاستثمار المحقق|شهادة|تأثير العميل)/.test(lowerText) &&
      !isReport

    if (isCaseStudy) {
      patterns.push('Success Story')
      return { detectedType: 'Case Study', detectedLanguage, patterns }
    }

    return null
  }
}

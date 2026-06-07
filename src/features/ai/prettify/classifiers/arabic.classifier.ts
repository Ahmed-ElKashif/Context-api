import { DocumentMetadata } from '../document-classifier'

export class ArabicClassifier {
  static classify(text: string, lowerText: string): DocumentMetadata {
    const patterns: string[] = []
    const detectedLanguage = 'arabic'

    // Exam/Quiz detection
    const isExam =
      /(امتحان|اختبار|كويز|تقييم|نصفي|نهائي)/.test(lowerText) ||
      /(خيارات متعددة|صح أم خطأ|صح أو خطأ|أكمل الفراغ|إجابة قصيرة|مقال|توصيل)/.test(lowerText) ||
      /(ضع دائرة|اختر الإجابة)/.test(lowerText) ||
      /([أ-د]\)|[أ-د]\.)\s+/i.test(text) // أ) ب) ج) أو أ. ب. ج.

    if (isExam) {
      if (/(خيارات متعددة|[أ-د]\)|[أ-د]\.)/i.test(text)) patterns.push('MCQ')
      if (/(صح أم خطأ|صح أو خطأ)/.test(lowerText)) patterns.push('True/False')
      if (/(أكمل الفراغ|___|_____|\[فراغ\])/.test(lowerText)) patterns.push('Fill-in-the-blank')
      if (/(توصيل|مسرد)/.test(lowerText)) patterns.push('Matching')
      if (/(مقال|إجابة قصيرة)/.test(lowerText)) patterns.push('Essay/Short Answer')
      
      return { detectedType: 'Exam/Quiz', detectedLanguage, patterns }
    }

    // Technical Documentation detection
    const isTechDoc =
      /(واجهة برمجة تطبيقات|نهاية طرفية|api|endpoint|swagger|openapi|changelog|readme)/.test(lowerText) ||
      /(const|let|var|function|class|def|import|export|public|private)/.test(text) ||
      /(GET|POST|PUT|DELETE|PATCH)\s+\//.test(text)

    if (isTechDoc) {
      if (/(GET|POST|PUT|DELETE|PATCH)\s+\//.test(text) || /(نهاية طرفية|api|endpoint)/.test(lowerText)) patterns.push('API Endpoints')
      if (/(const|let|var|function|class|def|import|export)/.test(text)) patterns.push('Code Blocks')
      return { detectedType: 'Technical Documentation', detectedLanguage, patterns }
    }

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

    // Recipe/Procedure detection
    const isRecipe =
      /(مكونات|مقادير|تعليمات|وقت التحضير|وقت الطبخ|يكفي لـ|ملعقة|ملعقة صغيرة|كوب|أكواب)/.test(lowerText)

    if (isRecipe) {
      if (/(مكونات|مقادير)/.test(lowerText)) patterns.push('Ingredients')
      if (/(تعليمات|خطوات|طريقة العمل)/.test(lowerText)) patterns.push('Steps')
      return { detectedType: 'Recipe/Procedure', detectedLanguage, patterns }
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
      !isTechDoc && !isMeetingNotes

    if (isReport) {
      if (/(ملخص تنفيذي|مستخلص)/.test(lowerText)) patterns.push('Summary')
      if (/(منهجية|نتائج)/.test(lowerText)) patterns.push('Analysis')
      return { detectedType: 'Report', detectedLanguage, patterns }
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

    // Research Paper detection
    const isResearchPaper =
      /(مستخلص|منهجية|مراجعة أدبيات|مراجع|استشهادات|مناقشة|نتائج|خاتمة)/.test(lowerText) &&
      !isTechDoc

    if (isResearchPaper) {
      if (/(مستخلص|منهجية)/.test(lowerText)) patterns.push('Research Structure')
      if (/(مراجع|استشهادات)/.test(lowerText)) patterns.push('Citations')
      return { detectedType: 'Research Paper', detectedLanguage, patterns }
    }

    // Study Guide detection
    const isStudyGuide =
      /(دليل دراسة|مفاهيم أساسية|بطاقات تعليمية|ملخص الفصل|أسئلة مراجعة|تعريفات)/.test(lowerText) &&
      !isExam

    if (isStudyGuide) {
      if (/(مفاهيم أساسية|تعريفات)/.test(lowerText)) patterns.push('Terminology')
      if (/(ملخص الفصل)/.test(lowerText)) patterns.push('Summaries')
      return { detectedType: 'Study Guide', detectedLanguage, patterns }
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

    // Code Snippet detection
    const isCodeSnippet =
      /(console\.log|import |export |function|class |public |private |const |let |var |def |return |=>|{|})/.test(text) &&
      (!isTechDoc || lowerText.length < 1000)

    if (isCodeSnippet) {
      patterns.push('Raw Code')
      return { detectedType: 'Code Snippet', detectedLanguage, patterns }
    }

    // Syllabus detection
    const isSyllabus =
      /(منهج|مخطط المقرر|توزيع الدرجات|الساعات المكتبية|القراءة المطلوبة|أهداف المقرر)/.test(lowerText) &&
      !isExam

    if (isSyllabus) {
      if (/(درجات|تقييم)/.test(lowerText)) patterns.push('Grading Rubric')
      if (/(جدول|تقويم)/.test(lowerText)) patterns.push('Course Schedule')
      return { detectedType: 'Syllabus', detectedLanguage, patterns }
    }

    // Lecture Transcript detection
    const isLectureTranscript =
      /(نص|محاضرة|أهم النقاط|أستاذ|معلم|فصل دراسي)/.test(lowerText) &&
      /(يعني|بالأساس|بشكل عام|طيب|آه)/.test(lowerText) // typical spoken word artifacts

    if (isLectureTranscript || /(ملاحظات المحاضرة|أهم النقاط)/.test(lowerText)) {
      patterns.push('Spoken Content')
      return { detectedType: 'Lecture Transcript', detectedLanguage, patterns }
    }

    // Changelog detection
    const isChangelog =
      /(سجل التغييرات|ملاحظات الإصدار|إصدار \d+\.\d+|أُضيف:|أُصلح:|تغير:|أُلغي:|أُزيل:|تغييرات جذرية)/.test(lowerText)

    if (isChangelog) {
      patterns.push('Version History')
      return { detectedType: 'Changelog', detectedLanguage, patterns }
    }

    // Database Schema detection
    const isSchema =
      /(create table|insert into|primary key|foreign key|varchar|json|uuid|boolean)/.test(lowerText) ||
      /(جدول قاعدة بيانات|مفتاح أساسي)/.test(lowerText) ||
      /(type\s+\w+\s+=\s+\{|interface\s+\w+\s+\{)/.test(text)

    if (isSchema) {
      patterns.push('Data Modeling')
      return { detectedType: 'Database Schema', detectedLanguage, patterns }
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
      !isFinancial

    if (isProjectRoadmap) {
      patterns.push('Project Milestones')
      return { detectedType: 'Project Roadmap', detectedLanguage, patterns }
    }

    // General fallback
    return { detectedType: 'General Document', detectedLanguage, patterns: ['Standard Flow'] }
  }
}

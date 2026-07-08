import { DocumentMetadata } from '../../document-classifier'

export class StudentArabicClassifier {
  static classify(text: string, lowerText: string): DocumentMetadata | null {
    const patterns: string[] = []
    const detectedLanguage = 'arabic'


    // Study Guide detection
    const isStudyGuide =
      /(دليل دراسة|دليل الدراسة|بطاقات تعليمية|ملخص الفصل|أسئلة مراجعة|التحضير للامتحان|مواد الدورة)/.test(lowerText) ||
      (/(مفاهيم أساسية|تعريفات)/.test(lowerText) && /(امتحان|اختبار|كويز|دراسة|فصل|محاضرة|منهج)/.test(lowerText))

    if (isStudyGuide) {
      if (/(مفاهيم أساسية|تعريفات)/.test(lowerText)) patterns.push('Terminology')
      if (/(ملخص الفصل)/.test(lowerText)) patterns.push('Summaries')
      return { detectedType: 'Study Guide', detectedLanguage, patterns }
    }

    // Syllabus detection
    const isSyllabus =
      /(منهج|مخطط المقرر|توزيع الدرجات|الساعات المكتبية|القراءة المطلوبة|أهداف المقرر)/.test(lowerText)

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


    // Lab Report detection
    const isLabReport =
      /(تقرير مختبر|تجربة|جهاز|إجراء|ملاحظات|نتائج ومناقشة|تحليل الخطأ|فرضية)/.test(lowerText)

    if (isLabReport) {
      patterns.push('Lab Sections')
      return { detectedType: 'Lab Report', detectedLanguage, patterns }
    }

    // Literature Review detection
    const isLiteratureReview =
      /(مراجعة الأدبيات|بحث حالي|سياق أكاديمي|توليف|مناهج|إطار نظري)/.test(lowerText)

    if (isLiteratureReview) {
      patterns.push('Literature Synthesis')
      return { detectedType: 'Literature Review', detectedLanguage, patterns }
    }

    // Research Proposal detection
    const isResearchProposal =
      /(مقترح بحث|بحث مقترح|أسئلة بحثية|أهمية الدراسة|جدول زمني|منهجية مقترحة|ميزانية)/.test(lowerText)

    if (isResearchProposal) {
      patterns.push('Proposal Elements')
      return { detectedType: 'Research Proposal', detectedLanguage, patterns }
    }

    // Case Study Analysis detection
    const isCaseStudyAnalysis =
      /(حالة دراسية|خلفية|بيان المشكلة|حلول مقترحة|توصيات|خطة تنفيذ)/.test(lowerText) &&
      !/\\b(business proposal|executive summary|project objectives|timeline|budget|deliverables|stakeholders)\\b/.test(lowerText)

    if (isCaseStudyAnalysis) {
      patterns.push('Case Analysis')
      return { detectedType: 'Case Study Analysis', detectedLanguage, patterns }
    }

    // Annotated Bibliography detection
    const isAnnotatedBibliography =
      /(قائمة مراجع مشروحة|ببليوغرافيا مشروحة|اقتباس|شرح|ملخص وتقييم|صلة بالبحث)/.test(lowerText)

    if (isAnnotatedBibliography) {
      patterns.push('Annotations')
      return { detectedType: 'Annotated Bibliography', detectedLanguage, patterns }
    }

    // Book/Article Review detection
    const isBookArticleReview =
      /(مراجعة كتاب|مراجعة مقال|حجة المؤلف|نقد|نقاط القوة والضعف|تقييم عام)/.test(lowerText)

    if (isBookArticleReview) {
      patterns.push('Critical Review')
      return { detectedType: 'Book/Article Review', detectedLanguage, patterns }
    }

    // Reflection Paper detection
    const isReflectionPaper =
      /(ورقة تأملية|تأمل شخصي|دروس مستفادة|نمو|رؤى شخصية|تأثير المقرر)/.test(lowerText)

    if (isReflectionPaper) {
      patterns.push('Reflective Elements')
      return { detectedType: 'Reflection Paper', detectedLanguage, patterns }
    }

    // Discussion Board Post detection
    const isDiscussionBoardPost =
      /(مشاركة نقاش|منتدى|رد على|استجابة زميل|موضوع|منشور أصلي)/.test(lowerText)

    if (isDiscussionBoardPost) {
      patterns.push('Forum Post')
      return { detectedType: 'Discussion Board Post', detectedLanguage, patterns }
    }

    // Math/Science Problem Set detection
    const isProblemSet =
      /(مجموعة مسائل|واجب منزلي|معادلات|الحل:|احسب|معطيات:|أثبت أن|اشتق)/.test(lowerText)

    if (isProblemSet) {
      patterns.push('Problem Solutions')
      return { detectedType: 'Math/Science Problem Set', detectedLanguage, patterns }
    }

    // Presentation Outline detection
    const isPresentationOutline =
      /(مخطط عرض تقديمي|شريحة \d+|ملاحظات المتحدث|نقاط الحديث|وسائل مساعدة بصرية|انتقال)/.test(lowerText) &&
      !/\\b(pitch deck|presentation|slide \\d+|the problem|the solution|market size|competitive advantage|business model|go to market)\\b/.test(lowerText)

    if (isPresentationOutline) {
      patterns.push('Slide Outline')
      return { detectedType: 'Presentation Outline', detectedLanguage, patterns }
    }

    // Final Project Documentation detection
    const isFinalProjectDoc =
      /(مشروع نهائي|مشروع تخرج|معمارية المشروع|تفاصيل التنفيذ|تحديات|عمل مستقبلي)/.test(lowerText)

    if (isFinalProjectDoc) {
      patterns.push('Project Documentation')
      return { detectedType: 'Final Project Documentation', detectedLanguage, patterns }
    }

    // Group Project Notes detection
    const isGroupProjectNotes =
      /(مشروع جماعي|اجتماع فريق|تفويض مهام|من يفعل ماذا|عصف ذهني)/.test(lowerText)

    if (isGroupProjectNotes) {
      patterns.push('Group Collaboration')
      return { detectedType: 'Group Project Notes', detectedLanguage, patterns }
    }

    // Debate Preparation Notes detection
    const isDebateNotes =
      /(مناظرة|مؤيد|معارض|تفنيد|بيان افتتاحي|بيان ختامي|استجواب)/.test(lowerText)

    if (isDebateNotes) {
      patterns.push('Debate Structure')
      return { detectedType: 'Debate Preparation Notes', detectedLanguage, patterns }
    }

    // Class Schedule detection
    const isClassSchedule =
      /(جدول دراسي|جدول حصص|الاثنين|الثلاثاء|الأربعاء|الخميس|الجمعة|ساعات معتمدة|غرفة|أستاذ)/.test(lowerText) &&
      !isSyllabus

    if (isClassSchedule) {
      patterns.push('Schedule')
      return { detectedType: 'Class Schedule', detectedLanguage, patterns }
    }

    // Lecture Notes detection
    const isLectureNotes =
      /(ملاحظات محاضرة|مذكرات صفية|قوانين مهمة|تواريخ مهمة|الاستعداد للامتحان|فصل \d+)/.test(lowerText) &&
      !isStudyGuide && !isLectureTranscript

    if (isLectureNotes) {
      patterns.push('Class Notes')
      return { detectedType: 'Lecture Notes', detectedLanguage, patterns }
    }

    // Personal Statement detection
    const isPersonalStatement =
      /(بيان شخصي|خطاب دوافع|بيان الغرض|لماذا أريد التقديم|أنشطة لا منهجية|أهداف أكاديمية)/.test(lowerText)

    if (isPersonalStatement) {
      patterns.push('Motivation Letter')
      return { detectedType: 'Personal Statement', detectedLanguage, patterns }
    }

    // Internship/Practicum Report detection
    const isInternshipReport =
      /(تقرير تدريب|تدريب عملي|مشرف|مهارات مكتسبة|مهام يومية|بيئة عمل|تطوير مهني)/.test(lowerText)

    if (isInternshipReport) {
      patterns.push('Internship Reflection')
      return { detectedType: 'Internship/Practicum Report', detectedLanguage, patterns }
    }

    // Essay detection (Fallback)
    const isEssay =
      /(مقال|أطروحة|فقرات الجسم|مقال تحليلي|مقال تفسيري|مقال مقنع)/.test(lowerText) ||
      (/(مقدمة|خاتمة|حجة)/.test(lowerText) && /(مقال|أطروحة|فقرة|واجب|موضوع)/.test(lowerText))

    if (isEssay) {
      patterns.push('Essay Structure')
      return { detectedType: 'Essay', detectedLanguage, patterns }
    }

    // Research Paper detection (Fallback)
    const isResearchPaper =
      (/(مراجعة الأدبيات|منهجية البحث|استشهادات|مراجعة الأقران|ورقة أكاديمية)/.test(lowerText) ||
       (/(مستخلص|منهجية|مراجع|مناقشة|نتائج|خاتمة)/.test(lowerText) && /(بحث|دراسة|ورقة|مجلة|أكاديمي|أطروحة)/.test(lowerText))) &&
      !/\b(api|endpoint|swagger|openapi|changelog|readme|const|let|var|function|class|def|import|export|public|private)\b/.test(lowerText)

    if (isResearchPaper) {
      if (/(مستخلص|منهجية)/.test(lowerText)) patterns.push('Research Structure')
      if (/(مراجع|استشهادات)/.test(lowerText)) patterns.push('Citations')
      return { detectedType: 'Research Paper', detectedLanguage, patterns }
    }

    // Exam/Quiz detection (Absolute fallback)
    const isExam =
      /(امتحان|كويز|نصفي|خيارات متعددة|صح أم خطأ|صح أو خطأ|أكمل الفراغ|ضع دائرة|اختر الإجابة)/.test(lowerText) ||
      (/(اختبار|تقييم|نهائي|إجابة قصيرة|توصيل)/.test(lowerText) && /(أسئلة|درجة|علامة|طالب|صف|نقاط)/.test(lowerText)) ||
      /([أ-د]\)|[أ-د]\.)\s+/i.test(text) // أ) ب) ج) أو أ. ب. ج.

    if (isExam) {
      if (/(خيارات متعددة|[أ-د]\)|[أ-د]\.)/i.test(text)) patterns.push('MCQ')
      if (/(صح أم خطأ|صح أو خطأ)/.test(lowerText)) patterns.push('True/False')
      if (/(أكمل الفراغ|___|_____|\[فراغ\])/.test(lowerText)) patterns.push('Fill-in-the-blank')
      if (/(توصيل|مسرد)/.test(lowerText)) patterns.push('Matching')
      if (/(مقال|إجابة قصيرة)/.test(lowerText)) patterns.push('Essay/Short Answer')
      
      return { detectedType: 'Exam/Quiz', detectedLanguage, patterns }
    }

    return null
  }
}

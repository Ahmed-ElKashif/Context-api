import { DocumentMetadata } from '../../document-classifier'

export class DeveloperArabicClassifier {
  static classify(text: string, lowerText: string): DocumentMetadata | null {
    const patterns: string[] = []
    const detectedLanguage = 'arabic'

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

    // Architecture Decision Record (ADR) detection
    const isADR =
      /(سجل القرار المعماري|سياق وبيان المشكلة|دوافع القرار|خيارات مدروسة|نتيجة القرار|عواقب إيجابية|عواقب سلبية|adr)/.test(lowerText)

    if (isADR) {
      patterns.push('Architectural Decision')
      return { detectedType: 'Architecture Decision Record', detectedLanguage, patterns }
    }

    // Pull Request detection
    const isPR =
      /(طلب سحب|وصف طلب السحب|إصلاحات #|يغلق #|خطوات الاختبار|كيفية الاختبار|pr description)/.test(lowerText) ||
      (/(ما الذي تغير|لماذا هذا ضروري|لقطات شاشة|قائمة تحقق)/.test(lowerText) && /(سحب|مراجعة|فرع|دمج|تغيير)/.test(lowerText))

    if (isPR) {
      patterns.push('Code Review Request')
      return { detectedType: 'Pull Request', detectedLanguage, patterns }
    }

    // Bug Report detection
    const isBugReport =
      /(تقرير خطأ|تذكرة مشكلة|خطوات إعادة الإنتاج|السلوك المتوقع|السلوك الفعلي|تتبع المكدس|تفاصيل البيئة|إصدار المتصفح|bug report)/.test(lowerText)

    if (isBugReport) {
      patterns.push('Defect Details')
      return { detectedType: 'Bug Report', detectedLanguage, patterns }
    }

    // Post-Mortem detection
    const isPostMortem =
      /(تحليل ما بعد الوفاة|تحليل السبب الجذري|تسلسل زمني للحادث|ما الذي سار بشكل خاطئ|ما الذي سار بشكل جيد|عناصر العمل|تدابير وقائية|rca|post-mortem)/.test(lowerText)

    if (isPostMortem) {
      patterns.push('Incident Analysis')
      return { detectedType: 'Post-Mortem', detectedLanguage, patterns }
    }

    // Runbook detection
    const isRunbook =
      /(دليل التشغيل|دليل اللعب|خطوات النشر|إجراء التراجع|دليل استكشاف الأخطاء وإصلاحها|مسار التصعيد|استعادة النظام|runbook)/.test(lowerText)

    if (isRunbook) {
      patterns.push('Operational Guide')
      return { detectedType: 'Runbook', detectedLanguage, patterns }
    }

    // Test Plan detection
    const isTestPlan =
      /(خطة اختبار|حالات اختبار|شروط مسبقة|خطوات الاختبار|نتائج متوقعة|نتائج فعلية|اجتياز\/فشل|اختبار الانحدار|اعتماد ضمان الجودة|test plan)/.test(lowerText)

    if (isTestPlan) {
      patterns.push('QA Testing')
      return { detectedType: 'Test Plan', detectedLanguage, patterns }
    }

    // User Story detection
    const isUserStory =
      /(قصة مستخدم|كمستخدم|أريد أن|بحيث|معايير القبول|نقاط القصة|تعريف الإنجاز|تذكرة أجايل|user story)/.test(lowerText)

    if (isUserStory) {
      patterns.push('Agile Requirements')
      return { detectedType: 'User Story', detectedLanguage, patterns }
    }

    // Security Audit detection
    const isSecurityAudit =
      /(تدقيق أمني|تقرير ثغرة|cve-\d{4}-\d+|cvss|مستوى الخطورة|استراتيجية التخفيف|اختبار اختراق|xss|sqli)/.test(lowerText)

    if (isSecurityAudit) {
      patterns.push('Security Review')
      return { detectedType: 'Security Audit', detectedLanguage, patterns }
    }

    // API Reference detection
    const isApiReference =
      /(مرجع واجهة برمجة التطبيقات|عنوان أساسي|رؤوس الطلب|جسم الاستجابة|رموز الحالة|تحديد المعدل|رمز مصادقة|معلمات الاستعلام|api reference)/.test(lowerText)

    if (isApiReference) {
      patterns.push('API Specs')
      return { detectedType: 'API Reference', detectedLanguage, patterns }
    }

    // System Design Document detection
    const isSystemDesign =
      /(تصميم النظام|طلب تعليقات|معمارية عالية المستوى|مخطط مكون|تدفق بيانات|تخطيط السعة|قابلية التوسع|اختناقات|rfc)/.test(lowerText) &&
      !isADR

    if (isSystemDesign) {
      patterns.push('System Architecture')
      return { detectedType: 'System Design Document', detectedLanguage, patterns }
    }

    // Code Review Feedback detection
    const isCodeReview =
      /(مراجعة كود|تغيير مقترح|يرجى الإصلاح|يبدو جيدا لي|تعارض دمج|إعادة هيكلة هذا|lgtm)/.test(lowerText)

    if (isCodeReview) {
      patterns.push('Peer Feedback')
      return { detectedType: 'Code Review Feedback', detectedLanguage, patterns }
    }

    // Release Notes detection
    const isReleaseNotes =
      /(ملاحظات الإصدار|إصدار \d+\.\d+\.\d+|ميزات جديدة|إصلاحات أخطاء|تحسينات|مشاكل معروفة|تعليمات الترقية|release notes)/.test(lowerText) &&
      !isChangelog

    if (isReleaseNotes) {
      patterns.push('Version Release')
      return { detectedType: 'Release Notes', detectedLanguage, patterns }
    }

    // Sprint Retrospective detection
    const isSprintRetro =
      /(ملاحظات بأثر رجعي|مراجعة السباق|ما الذي سار بشكل جيد|ما الذي لم يسر بشكل جيد|ما الذي يمكننا تحسينه|عناصر العمل|سباق \d+|retrospective)/.test(lowerText)

    if (isSprintRetro) {
      patterns.push('Agile Reflection')
      return { detectedType: 'Sprint Retrospective', detectedLanguage, patterns }
    }

    // Daily Standup Notes detection
    const isStandup =
      /(اجتماع وقوفي يومي|سكرم|ماذا فعلت البارحة|ماذا ستفعل اليوم|أي عوائق|معوقات|standup|scrum)/.test(lowerText)

    if (isStandup) {
      patterns.push('Daily Status')
      return { detectedType: 'Daily Standup Notes', detectedLanguage, patterns }
    }

    // Readme / Onboarding detection
    const isReadme =
      /(البدء|متطلبات مسبقة|خطوات التثبيت|كيفية التشغيل|تطوير محلي|متغيرات البيئة|npm install|yarn install)/.test(lowerText) &&
      !isRunbook

    if (isReadme) {
      patterns.push('Project Setup')
      return { detectedType: 'Readme / Onboarding', detectedLanguage, patterns }
    }

    // Database Migration Plan detection
    const isDbMigration =
      /(ترحيل قاعدة البيانات|تغيير المخطط|برنامج نصي تصاعدي|برنامج نصي تنازلي|خطوات التراجع|تغيير جدول|إضافة عمود|حذف جدول|سلامة البيانات)/.test(lowerText)

    if (isDbMigration) {
      patterns.push('DB Alteration')
      return { detectedType: 'Database Migration Plan', detectedLanguage, patterns }
    }

    // Contributing Guidelines detection
    const isContributing =
      /(إرشادات المساهمة|كيفية المساهمة|قواعد السلوك|استراتيجية التفرع|تنسيق رسالة الالتزام|عملية طلب السحب|contributing)/.test(lowerText)

    if (isContributing) {
      patterns.push('Open Source Rules')
      return { detectedType: 'Contributing Guidelines', detectedLanguage, patterns }
    }

    // Environment Setup Guide detection
    const isEnvSetup =
      /(إعداد البيئة|docker-compose|تكوين كوبيرنيتيس|بيانات اعتماد aws|مفاتيح سرية|منافذ|تركيب وحدات تخزين|.env)/.test(lowerText)

    if (isEnvSetup) {
      patterns.push('Infra Config')
      return { detectedType: 'Environment Setup Guide', detectedLanguage, patterns }
    }

    // Technical Documentation detection
    const isTechDoc =
      /(واجهة برمجة تطبيقات|نهاية طرفية|مواصفات تقنية|توثيق|api|endpoint|swagger|openapi)/.test(lowerText) ||
      /(const|let|var|function|class|def|import|export|public|private)/.test(text) ||
      /(GET|POST|PUT|DELETE|PATCH)\s+\//.test(text)

    if (isTechDoc) {
      if (/(GET|POST|PUT|DELETE|PATCH)\s+\//.test(text) || /(نهاية طرفية|api|endpoint)/.test(lowerText)) patterns.push('API Endpoints')
      if (/(const|let|var|function|class|def|import|export)/.test(text)) patterns.push('Code Blocks')
      return { detectedType: 'Technical Documentation', detectedLanguage, patterns }
    }

    // Code Snippet detection
    const isCodeSnippet =
      /(console\.log|import |export |function|class |public |private |const |let |var |def |return |=>|{|})/.test(text)

    if (isCodeSnippet) {
      patterns.push('Raw Code')
      return { detectedType: 'Code Snippet', detectedLanguage, patterns }
    }

    return null
  }
}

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

    // General fallback
    return { detectedType: 'General Document', detectedLanguage, patterns: ['Standard Flow'] }
  }
}

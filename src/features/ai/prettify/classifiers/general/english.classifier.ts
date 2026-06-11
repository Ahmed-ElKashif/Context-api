import { DocumentMetadata } from '../../document-classifier'

export class GeneralEnglishClassifier {
  static classify(text: string, lowerText: string): DocumentMetadata | null {
    const patterns: string[] = []
    const detectedLanguage = 'english'

    // Recipe/Procedure detection
    const isRecipe =
      /\b(ingredients|instructions|prep time|cook time|serves|yields|tablespoon|teaspoon|cups?)\b/.test(lowerText)

    if (isRecipe) {
      if (/\b(ingredients?)\b/.test(lowerText)) patterns.push('Ingredients')
      if (/\b(instructions?|steps?|directions?)\b/.test(lowerText)) patterns.push('Steps')
      return { detectedType: 'Recipe/Procedure', detectedLanguage, patterns }
    }

    // Email Thread / Chat Log detection
    const isEmail =
      /\b(from:|to:|subject:|date:|sent:|cc:|bcc:)\b/.test(lowerText) ||
      /@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/.test(text)

    if (isEmail) {
      if (/\b(from:|to:|sent:)\b/.test(lowerText)) patterns.push('Headers')
      if (/\b(subject:)\b/.test(lowerText)) patterns.push('Subject')
      return { detectedType: 'Email Thread', detectedLanguage, patterns }
    }

    // Financial / Inventory Statement (Excel typically)
    const isFinancial =
      /\b(balance sheet|income statement|cash flow|ledger|inventory|roster|q1|q2|q3|q4|ytd)\b/.test(lowerText)

    if (isFinancial) {
      if (/\b(q1|q2|q3|q4|ytd)\b/.test(lowerText)) patterns.push('Quarters')
      if (/\b(revenue|expenses|profit|loss)\b/.test(lowerText)) patterns.push('Financials')
      return { detectedType: 'Financial Statement', detectedLanguage, patterns }
    }

    // Travel Itinerary detection
    const isTravelItinerary =
      /\b(itinerary|flight|hotel reservation|confirmation number|check-in|departure|arrival|boarding time|terminal|gate)\b/.test(lowerText)

    if (isTravelItinerary) {
      patterns.push('Travel Plans')
      return { detectedType: 'Travel Itinerary', detectedLanguage, patterns }
    }

    // Workout Plan detection
    const isWorkoutPlan =
      /\b(workout|fitness routine|sets|reps|rest|dumbbell|barbell|cardio|warmup|cool down|amrap|emom)\b/.test(lowerText)

    if (isWorkoutPlan) {
      patterns.push('Fitness Schedule')
      return { detectedType: 'Workout Plan', detectedLanguage, patterns }
    }

    // Event Plan detection
    const isEventPlan =
      /\b(event plan|guest list|rsvp|venue|catering|dress code|dj|entertainment|seating chart|party planning)\b/.test(lowerText)

    if (isEventPlan) {
      patterns.push('Event Logistics')
      return { detectedType: 'Event Plan', detectedLanguage, patterns }
    }

    // General fallback
    return { detectedType: 'General Document', detectedLanguage, patterns: ['Standard Flow'] }
  }
}

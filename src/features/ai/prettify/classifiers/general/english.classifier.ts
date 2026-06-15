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

    // Personal Budget detection
    const isPersonalBudget =
      /\b(personal budget|monthly budget|income|expenses|savings goal|fixed costs|variable costs|groceries|utilities|disposable income)\b/.test(lowerText) &&
      !isFinancial

    if (isPersonalBudget) {
      patterns.push('Household Finance')
      return { detectedType: 'Personal Budget', detectedLanguage, patterns }
    }

    // To-Do List detection
    const isTodoList =
      /\b(to-do list|todo list|daily tasks|checklist|errands|groceries|priority|pending|completed|reminders)\b/.test(lowerText) &&
      !isEventPlan

    if (isTodoList) {
      patterns.push('Task Tracking')
      return { detectedType: 'To-Do List', detectedLanguage, patterns }
    }

    // Cover Letter detection
    const isCoverLetter =
      /\b(cover letter|hiring manager|application for|sincerely|job application|enclosed resume|expressed interest|qualifications)\b/.test(lowerText)

    if (isCoverLetter) {
      patterns.push('Job Application')
      return { detectedType: 'Cover Letter', detectedLanguage, patterns }
    }

    // Journal Entry detection
    const isJournalEntry =
      /\b(dear diary|journal entry|thoughts|feelings|reflections|today was|grateful for|mood)\b/.test(lowerText)

    if (isJournalEntry) {
      patterns.push('Personal Reflection')
      return { detectedType: 'Journal Entry', detectedLanguage, patterns }
    }

    // Packing List detection
    const isPackingList =
      /\b(packing list|vacation prep|luggage|carry-on|toiletries|clothing|adapters|chargers|passport|travel essentials)\b/.test(lowerText) &&
      !isTravelItinerary

    if (isPackingList) {
      patterns.push('Travel Prep')
      return { detectedType: 'Packing List', detectedLanguage, patterns }
    }

    // Product/Media Review detection
    const isReview =
      /\b(product review|book review|movie review|rating|pros|cons|verdict|highly recommend|worth the price|disappointing)\b/.test(lowerText)

    if (isReview) {
      patterns.push('Opinion/Critique')
      return { detectedType: 'Product/Media Review', detectedLanguage, patterns }
    }

    // Complaint Letter detection
    const isComplaintLetter =
      /\b(complaint|customer service|dissatisfied|unacceptable|refund|compensation|escalate|poor service|defective|manager)\b/.test(lowerText)

    if (isComplaintLetter) {
      patterns.push('Customer Grievance')
      return { detectedType: 'Complaint Letter', detectedLanguage, patterns }
    }

    // Newsletter detection
    const isNewsletter =
      /\b(newsletter|updates|monthly recap|what's new|upcoming events|unsubscribe|subscriber|featured article|community)\b/.test(lowerText)

    if (isNewsletter) {
      patterns.push('Broadcast Comm')
      return { detectedType: 'Newsletter', detectedLanguage, patterns }
    }

    // Personal Health Record detection
    const isHealthRecord =
      /\b(personal health record|allergies|current medications|blood type|emergency contact|vaccinations|medical history|doctor appointments)\b/.test(lowerText)

    if (isHealthRecord) {
      patterns.push('Personal Medical Data')
      return { detectedType: 'Personal Health Record', detectedLanguage, patterns }
    }

    // Lease/Rental Agreement detection
    const isLeaseAgreement =
      /\b(lease agreement|rental agreement|tenant|landlord|security deposit|monthly rent|subletting|eviction|pet policy|utilities included)\b/.test(lowerText)

    if (isLeaseAgreement) {
      patterns.push('Housing Contract')
      return { detectedType: 'Lease/Rental Agreement', detectedLanguage, patterns }
    }

    // General fallback
    return { detectedType: 'General Document', detectedLanguage, patterns: ['Standard Flow'] }
  }
}

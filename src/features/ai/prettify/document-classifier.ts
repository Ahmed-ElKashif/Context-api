export type DocumentType =
  | 'Exam/Quiz'
  | 'Technical Documentation'
  | 'Meeting Notes'
  | 'Legal Document'
  | 'Recipe/Procedure'
  | 'Resume'
  | 'Invoice'
  | 'Report'
  | 'Email Thread'
  | 'Financial Statement'
  | 'General Document'

export interface DocumentMetadata {
  detectedType: DocumentType
  patterns: string[]
}

export class DocumentClassifier {
  /**
   * Scans raw text to classify the document type and detect specific patterns.
   * This deterministic pre-analysis is used to inject modular rules into the LLM prompt.
   */
  static classifyDocument(text: string): DocumentMetadata {
    const lowerText = text.toLowerCase()
    const patterns: string[] = []
    
    // Exam/Quiz detection
    const isExam =
      /\b(exam|quiz|test|midterm|final|assessment)\b/.test(lowerText) ||
      /\b(multiple choice|true or false|right or wrong|fill in the blank|short answer|essay|matching)\b/.test(lowerText) ||
      /\b(circle the correct answer|choose the best answer)\b/.test(lowerText) ||
      /\b([a-d]\)|[a-d]\.)\s+/i.test(text) // A) B) C) or a. b. c.

    if (isExam) {
      if (/\b(multiple choice|[a-d]\)|[a-d]\.)\b/i.test(text)) patterns.push('MCQ')
      if (/\b(true or false|right or wrong|t\/f)\b/.test(lowerText)) patterns.push('True/False')
      if (/\b(fill in the blank|___|_____|\[blank\])\b/.test(lowerText)) patterns.push('Fill-in-the-blank')
      if (/\b(matching|glossary)\b/.test(lowerText)) patterns.push('Matching')
      if (/\b(essay|short answer)\b/.test(lowerText)) patterns.push('Essay/Short Answer')
      
      return { detectedType: 'Exam/Quiz', patterns }
    }

    // Technical Documentation detection
    const isTechDoc =
      /\b(api|endpoint|swagger|openapi|changelog|readme)\b/.test(lowerText) ||
      /\b(const|let|var|function|class|def|import|export|public|private)\b/.test(text) ||
      /(GET|POST|PUT|DELETE|PATCH)\s+\//.test(text)

    if (isTechDoc) {
      if (/(GET|POST|PUT|DELETE|PATCH)\s+\//.test(text) || /\b(endpoint|api)\b/.test(lowerText)) patterns.push('API Endpoints')
      if (/\b(const|let|var|function|class|def|import|export)\b/.test(text)) patterns.push('Code Blocks')
      return { detectedType: 'Technical Documentation', patterns }
    }

    // Meeting Notes detection
    const isMeetingNotes =
      /\b(meeting|agenda|minutes|attendees|action items|decisions)\b/.test(lowerText) ||
      /\b(action item|to-do|todo)\b/.test(lowerText)

    if (isMeetingNotes) {
      if (/\b(action items?|to-?dos?)\b/.test(lowerText)) patterns.push('Action Items')
      if (/\b(attendees?|participants?)\b/.test(lowerText)) patterns.push('Attendees')
      return { detectedType: 'Meeting Notes', patterns }
    }

    // Legal Document detection
    const isLegalDoc =
      /\b(agreement|contract|clause|party|whereas|hereby|terms and conditions|liability|indemnification)\b/.test(lowerText)

    if (isLegalDoc) {
      if (/\b(clause|article|section)\b/.test(lowerText)) patterns.push('Clauses')
      if (/\b(terms|definitions)\b/.test(lowerText)) patterns.push('Definitions')
      return { detectedType: 'Legal Document', patterns }
    }

    // Recipe/Procedure detection
    const isRecipe =
      /\b(ingredients|instructions|prep time|cook time|serves|yields|tablespoon|teaspoon|cups?)\b/.test(lowerText)

    if (isRecipe) {
      if (/\b(ingredients?)\b/.test(lowerText)) patterns.push('Ingredients')
      if (/\b(instructions?|steps?|directions?)\b/.test(lowerText)) patterns.push('Steps')
      return { detectedType: 'Recipe/Procedure', patterns }
    }

    // Resume / CV detection
    const isResume =
      /\b(resume|curriculum vitae|cv|work experience|education|skills|certifications|references)\b/.test(lowerText)

    if (isResume) {
      if (/\b(experience|employment history|work history)\b/.test(lowerText)) patterns.push('Work Experience')
      if (/\b(education|degree|university|college)\b/.test(lowerText)) patterns.push('Education')
      return { detectedType: 'Resume', patterns }
    }

    // Invoice / Receipt detection
    const isInvoice =
      /\b(invoice|receipt|billed to|total amount|subtotal|tax|balance due|payment terms)\b/.test(lowerText) &&
      /\b(\$|€|£|usd|eur|gbp)\b/.test(lowerText)

    if (isInvoice) {
      if (/\b(total|subtotal|balance due)\b/.test(lowerText)) patterns.push('Totals')
      if (/\b(billed to|ship to)\b/.test(lowerText)) patterns.push('Billing Info')
      return { detectedType: 'Invoice', patterns }
    }

    // Report / Whitepaper detection
    const isReport =
      /\b(executive summary|methodology|introduction|conclusion|findings|analysis|abstract)\b/.test(lowerText) &&
      !isTechDoc && !isMeetingNotes

    if (isReport) {
      if (/\b(executive summary|abstract)\b/.test(lowerText)) patterns.push('Summary')
      if (/\b(methodology|findings)\b/.test(lowerText)) patterns.push('Analysis')
      return { detectedType: 'Report', patterns }
    }

    // Email Thread / Chat Log detection
    const isEmail =
      /\b(from:|to:|subject:|date:|sent:|cc:|bcc:)\b/.test(lowerText) ||
      /@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/.test(text)

    if (isEmail) {
      if (/\b(from:|to:|sent:)\b/.test(lowerText)) patterns.push('Headers')
      if (/\b(subject:)\b/.test(lowerText)) patterns.push('Subject')
      return { detectedType: 'Email Thread', patterns }
    }

    // Financial / Inventory Statement (Excel typically)
    const isFinancial =
      /\b(balance sheet|income statement|cash flow|ledger|inventory|roster|q1|q2|q3|q4|ytd)\b/.test(lowerText)

    if (isFinancial) {
      if (/\b(q1|q2|q3|q4|ytd)\b/.test(lowerText)) patterns.push('Quarters')
      if (/\b(revenue|expenses|profit|loss)\b/.test(lowerText)) patterns.push('Financials')
      return { detectedType: 'Financial Statement', patterns }
    }

    // General fallback
    return { detectedType: 'General Document', patterns: ['Standard Flow'] }
  }
}

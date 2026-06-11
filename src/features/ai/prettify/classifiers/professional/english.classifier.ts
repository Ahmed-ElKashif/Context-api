import { DocumentMetadata } from '../../document-classifier'

export class ProfessionalEnglishClassifier {
  static classify(text: string, lowerText: string): DocumentMetadata | null {
    const patterns: string[] = []
    const detectedLanguage = 'english'

    // Meeting Notes detection
    const isMeetingNotes =
      /\b(meeting|agenda|minutes|attendees|action items|decisions)\b/.test(lowerText) ||
      /\b(action item|to-do|todo)\b/.test(lowerText)

    if (isMeetingNotes) {
      if (/\b(action items?|to-?dos?)\b/.test(lowerText)) patterns.push('Action Items')
      if (/\b(attendees?|participants?)\b/.test(lowerText)) patterns.push('Attendees')
      return { detectedType: 'Meeting Notes', detectedLanguage, patterns }
    }

    // Legal Document detection
    const isLegalDoc =
      /\b(agreement|contract|clause|party|whereas|hereby|terms and conditions|liability|indemnification)\b/.test(lowerText)

    if (isLegalDoc) {
      if (/\b(clause|article|section)\b/.test(lowerText)) patterns.push('Clauses')
      if (/\b(terms|definitions)\b/.test(lowerText)) patterns.push('Definitions')
      return { detectedType: 'Legal Document', detectedLanguage, patterns }
    }

    // Resume / CV detection
    const isResume =
      /\b(resume|curriculum vitae|cv|work experience|education|skills|certifications|references)\b/.test(lowerText)

    if (isResume) {
      if (/\b(experience|employment history|work history)\b/.test(lowerText)) patterns.push('Work Experience')
      if (/\b(education|degree|university|college)\b/.test(lowerText)) patterns.push('Education')
      return { detectedType: 'Resume', detectedLanguage, patterns }
    }

    // Invoice / Receipt detection
    const isInvoice =
      /\b(invoice|receipt|billed to|total amount|subtotal|tax|balance due|payment terms)\b/.test(lowerText) &&
      /\b(\$|€|£|usd|eur|gbp)\b/.test(lowerText)

    if (isInvoice) {
      if (/\b(total|subtotal|balance due)\b/.test(lowerText)) patterns.push('Totals')
      if (/\b(billed to|ship to)\b/.test(lowerText)) patterns.push('Billing Info')
      return { detectedType: 'Invoice', detectedLanguage, patterns }
    }

    // Report / Whitepaper detection
    const isReport =
      /\b(executive summary|methodology|introduction|conclusion|findings|analysis|abstract)\b/.test(lowerText) &&
      !/\\b(api|endpoint|swagger|openapi|changelog|readme|const|let|var|function|class|def|import|export|public|private)\\b/.test(lowerText) && !isMeetingNotes

    if (isReport) {
      if (/\b(executive summary|abstract)\b/.test(lowerText)) patterns.push('Summary')
      if (/\b(methodology|findings)\b/.test(lowerText)) patterns.push('Analysis')
      return { detectedType: 'Report', detectedLanguage, patterns }
    }

    // Business Proposal detection
    const isBusinessProposal =
      /\b(business proposal|executive summary|project objectives|timeline|budget|deliverables|stakeholders)\b/.test(lowerText) &&
      !isInvoice

    if (isBusinessProposal) {
      if (/\b(budget|timeline)\b/.test(lowerText)) patterns.push('Project Logistics')
      if (/\b(executive summary|deliverables)\b/.test(lowerText)) patterns.push('Business Planning')
      return { detectedType: 'Business Proposal', detectedLanguage, patterns }
    }

    // Marketing Brief detection
    const isMarketingBrief =
      /\b(marketing brief|target audience|key messaging|campaign goals|budget allocation|marketing channels|persona)\b/.test(lowerText)

    if (isMarketingBrief) {
      patterns.push('Marketing Strategy')
      return { detectedType: 'Marketing Brief', detectedLanguage, patterns }
    }

    // Interview Feedback detection
    const isInterviewFeedback =
      /\b(interview feedback|candidate|strengths|weaknesses|hire|no hire|technical interview|culture fit)\b/.test(lowerText)

    if (isInterviewFeedback) {
      patterns.push('HR Review')
      return { detectedType: 'Interview Feedback', detectedLanguage, patterns }
    }

    // Pitch Deck detection
    const isPitchDeck =
      /\b(pitch deck|presentation|slide \d+|the problem|the solution|market size|competitive advantage|business model|go to market)\b/.test(lowerText)

    if (isPitchDeck) {
      patterns.push('Slide Outline')
      return { detectedType: 'Pitch Deck', detectedLanguage, patterns }
    }

    // Medical Report detection
    const isMedicalReport =
      /\b(patient|diagnosis|symptoms|treatment|medication|vital signs|blood pressure|heart rate|clinical|lab results)\b/.test(lowerText)

    if (isMedicalReport) {
      patterns.push('Clinical Data')
      return { detectedType: 'Medical Report', detectedLanguage, patterns }
    }

    // Project Roadmap detection
    const isProjectRoadmap =
      /\b(roadmap|milestones|q1|q2|q3|q4|sprint|deliverables|epic|gantt|phase 1|phase 2|dependencies|backlog)\b/.test(lowerText) &&
      !/\\b(balance sheet|income statement|cash flow|ledger|inventory|roster|q1|q2|q3|q4|ytd)\\b/.test(lowerText)

    if (isProjectRoadmap) {
      patterns.push('Project Milestones')
      return { detectedType: 'Project Roadmap', detectedLanguage, patterns }
    }

    // Standard Operating Procedure (SOP) detection
    const isSOP =
      /\b(standard operating procedure|sop|procedure|step-by-step|guidelines|purpose|scope|responsibilities|document control)\b/.test(lowerText) &&
      !isMedicalReport

    if (isSOP) {
      patterns.push('Procedural Steps')
      return { detectedType: 'Standard Operating Procedure', detectedLanguage, patterns }
    }

    // Internal Memo detection
    const isInternalMemo =
      /\b(memorandum|internal memo|to:|from:|subject:|date:|internal update|company-wide)\b/.test(lowerText) &&
      !isBusinessProposal

    if (isInternalMemo) {
      patterns.push('Corporate Comm')
      return { detectedType: 'Internal Memo', detectedLanguage, patterns }
    }

    // Expense Report detection
    const isExpenseReport =
      /\b(expense report|reimbursement|out-of-pocket|receipts attached|category|incurred|amount due to employee)\b/.test(lowerText)

    if (isExpenseReport) {
      patterns.push('Itemized Expenses')
      return { detectedType: 'Expense Report', detectedLanguage, patterns }
    }

    // Performance Review detection
    const isPerformanceReview =
      /\b(performance review|appraisal|areas for improvement|core competencies|achievements|goals for next review|exceeds expectations)\b/.test(lowerText)

    if (isPerformanceReview) {
      patterns.push('Employee Evaluation')
      return { detectedType: 'Performance Review', detectedLanguage, patterns }
    }

    // SWOT Analysis detection
    const isSwot =
      /\b(swot|strengths|weaknesses|opportunities|threats|internal factors|external factors|strategic analysis)\b/.test(lowerText) &&
      !isBusinessProposal

    if (isSwot) {
      patterns.push('Strategic Framework')
      return { detectedType: 'SWOT Analysis', detectedLanguage, patterns }
    }

    // Cost-Benefit Analysis detection
    const isCostBenefit =
      /\b(cost-benefit|cba|roi|return on investment|net present value|npv|payback period|intangible benefits|opportunity cost)\b/.test(lowerText)

    if (isCostBenefit) {
      patterns.push('Financial Justification')
      return { detectedType: 'Cost-Benefit Analysis', detectedLanguage, patterns }
    }

    // Service Level Agreement (SLA) detection
    const isSLA =
      /\b(service level agreement|sla|uptime|response time|resolution time|penalties|service credits|availability|escalation matrix)\b/.test(lowerText)

    if (isSLA) {
      patterns.push('Service Guarantees')
      return { detectedType: 'Service Level Agreement', detectedLanguage, patterns }
    }

    // Employee Handbook / Policy detection
    const isEmployeeHandbook =
      /\b(employee handbook|code of conduct|company policy|leave policy|dress code|anti-harassment|workplace safety|benefits overview)\b/.test(lowerText)

    if (isEmployeeHandbook) {
      patterns.push('Corporate Rules')
      return { detectedType: 'Employee Handbook', detectedLanguage, patterns }
    }

    // Job Description detection
    const isJobDescription =
      /\b(job description|role responsibilities|qualifications|requirements|nice to have|reporting to|key duties|salary range|benefits)\b/.test(lowerText)

    if (isJobDescription) {
      patterns.push('Role Definition')
      return { detectedType: 'Job Description', detectedLanguage, patterns }
    }

    // Onboarding Checklist detection
    const isOnboarding =
      /\b(onboarding checklist|new hire|first week|first 30 days|it setup|hr paperwork|welcome email|orientation|training schedule)\b/.test(lowerText) &&
      !isSOP

    if (isOnboarding) {
      patterns.push('New Hire Steps')
      return { detectedType: 'Onboarding Checklist', detectedLanguage, patterns }
    }

    // Sales Playbook detection
    const isSalesPlaybook =
      /\b(sales playbook|objection handling|cold calling|sales script|discovery questions|closing techniques|buyer persona|value proposition)\b/.test(lowerText)

    if (isSalesPlaybook) {
      patterns.push('Sales Strategy')
      return { detectedType: 'Sales Playbook', detectedLanguage, patterns }
    }

    // Case Study detection
    const isCaseStudy =
      /\b(case study|the challenge|the solution|the results|success story|key metrics|roi achieved|testimonial|customer impact)\b/.test(lowerText) &&
      !isReport

    if (isCaseStudy) {
      patterns.push('Success Story')
      return { detectedType: 'Case Study', detectedLanguage, patterns }
    }

    return null
  }
}

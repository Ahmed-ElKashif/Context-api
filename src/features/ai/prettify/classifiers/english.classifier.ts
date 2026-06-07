import { DocumentMetadata } from '../document-classifier'

export class EnglishClassifier {
  static classify(text: string, lowerText: string): DocumentMetadata {
    const patterns: string[] = []
    const detectedLanguage = 'english'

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
      
      return { detectedType: 'Exam/Quiz', detectedLanguage, patterns }
    }

    // Technical Documentation detection
    const isTechDoc =
      /\b(api|endpoint|swagger|openapi|changelog|readme)\b/.test(lowerText) ||
      /\b(const|let|var|function|class|def|import|export|public|private)\b/.test(text) ||
      /(GET|POST|PUT|DELETE|PATCH)\s+\//.test(text)

    if (isTechDoc) {
      if (/(GET|POST|PUT|DELETE|PATCH)\s+\//.test(text) || /\b(endpoint|api)\b/.test(lowerText)) patterns.push('API Endpoints')
      if (/\b(const|let|var|function|class|def|import|export)\b/.test(text)) patterns.push('Code Blocks')
      return { detectedType: 'Technical Documentation', detectedLanguage, patterns }
    }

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

    // Recipe/Procedure detection
    const isRecipe =
      /\b(ingredients|instructions|prep time|cook time|serves|yields|tablespoon|teaspoon|cups?)\b/.test(lowerText)

    if (isRecipe) {
      if (/\b(ingredients?)\b/.test(lowerText)) patterns.push('Ingredients')
      if (/\b(instructions?|steps?|directions?)\b/.test(lowerText)) patterns.push('Steps')
      return { detectedType: 'Recipe/Procedure', detectedLanguage, patterns }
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
      !isTechDoc && !isMeetingNotes

    if (isReport) {
      if (/\b(executive summary|abstract)\b/.test(lowerText)) patterns.push('Summary')
      if (/\b(methodology|findings)\b/.test(lowerText)) patterns.push('Analysis')
      return { detectedType: 'Report', detectedLanguage, patterns }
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

    // Research Paper detection
    const isResearchPaper =
      /\b(abstract|methodology|literature review|references|citations|discussion|results|conclusion)\b/.test(lowerText) &&
      !isTechDoc

    if (isResearchPaper) {
      if (/\b(abstract|methodology)\b/.test(lowerText)) patterns.push('Research Structure')
      if (/\b(references|citations)\b/.test(lowerText)) patterns.push('Citations')
      return { detectedType: 'Research Paper', detectedLanguage, patterns }
    }

    // Study Guide detection
    const isStudyGuide =
      /\b(study guide|key concepts|flashcards|chapter summary|review questions|definitions)\b/.test(lowerText) &&
      !isExam

    if (isStudyGuide) {
      if (/\b(key concepts|definitions)\b/.test(lowerText)) patterns.push('Terminology')
      if (/\b(chapter summary)\b/.test(lowerText)) patterns.push('Summaries')
      return { detectedType: 'Study Guide', detectedLanguage, patterns }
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

    // Code Snippet detection
    const isCodeSnippet =
      /\b(console\.log|import |export |function|class |public |private |const |let |var |def |return |=>|{|})\b/.test(text) &&
      (!isTechDoc || lowerText.length < 1000)

    if (isCodeSnippet) {
      patterns.push('Raw Code')
      return { detectedType: 'Code Snippet', detectedLanguage, patterns }
    }

    // Syllabus detection
    const isSyllabus =
      /\b(syllabus|course outline|grading scale|office hours|required reading|course objectives)\b/.test(lowerText) &&
      !isExam

    if (isSyllabus) {
      if (/\b(grading|evaluation)\b/.test(lowerText)) patterns.push('Grading Rubric')
      if (/\b(schedule|calendar)\b/.test(lowerText)) patterns.push('Course Schedule')
      return { detectedType: 'Syllabus', detectedLanguage, patterns }
    }

    // Lecture Transcript detection
    const isLectureTranscript =
      /\b(transcript|lecture|key takeaways|professor|instructor|semester)\b/.test(lowerText) &&
      /\b(um|uh|like|so essentially|basically)\b/.test(lowerText) // typical spoken word artifacts

    if (isLectureTranscript || /\b(lecture notes|key takeaways)\b/.test(lowerText)) {
      patterns.push('Spoken Content')
      return { detectedType: 'Lecture Transcript', detectedLanguage, patterns }
    }

    // Changelog detection
    const isChangelog =
      /\b(changelog|release notes|version \d+\.\d+|added:|fixed:|changed:|deprecated:|removed:|breaking changes?)\b/.test(lowerText)

    if (isChangelog) {
      patterns.push('Version History')
      return { detectedType: 'Changelog', detectedLanguage, patterns }
    }

    // Database Schema detection
    const isSchema =
      /\b(create table|insert into|primary key|foreign key|varchar|json|uuid|boolean)\b/.test(lowerText) ||
      /\b(type\s+\w+\s+=\s+\{|interface\s+\w+\s+\{)\b/.test(text)

    if (isSchema) {
      patterns.push('Data Modeling')
      return { detectedType: 'Database Schema', detectedLanguage, patterns }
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
      !isFinancial

    if (isProjectRoadmap) {
      patterns.push('Project Milestones')
      return { detectedType: 'Project Roadmap', detectedLanguage, patterns }
    }

    // General fallback
    return { detectedType: 'General Document', detectedLanguage, patterns: ['Standard Flow'] }
  }
}

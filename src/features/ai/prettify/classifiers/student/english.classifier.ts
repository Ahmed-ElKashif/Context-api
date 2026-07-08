import { DocumentMetadata } from '../../document-classifier'

export class StudentEnglishClassifier {
  static classify(text: string, lowerText: string): DocumentMetadata | null {
    const patterns: string[] = []
    const detectedLanguage = 'english'

    // Study Guide detection
    const isStudyGuide =
      /\b(study guide|flashcards|chapter summary|review questions|exam prep|course material)\b/.test(lowerText) ||
      (/\b(key concepts|definitions)\b/.test(lowerText) && /\b(exam|test|quiz|study|chapter|lecture|syllabus)\b/.test(lowerText))

    if (isStudyGuide) {
      if (/\b(key concepts|definitions)\b/.test(lowerText)) patterns.push('Terminology')
      if (/\b(chapter summary)\b/.test(lowerText)) patterns.push('Summaries')
      return { detectedType: 'Study Guide', detectedLanguage, patterns }
    }

    // Syllabus detection
    const isSyllabus =
      /\b(syllabus|course outline|grading scale|office hours|required reading|course objectives)\b/.test(lowerText)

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


    // Lab Report detection
    const isLabReport =
      /\b(lab report|experiment|apparatus|procedure|observations|results and discussion|error analysis|hypothesis)\b/.test(lowerText)

    if (isLabReport) {
      patterns.push('Lab Sections')
      return { detectedType: 'Lab Report', detectedLanguage, patterns }
    }

    // Literature Review detection
    const isLiteratureReview =
      /\b(literature review|existing research|scholarly context|synthesis|methodological approaches|theoretical framework)\b/.test(lowerText)

    if (isLiteratureReview) {
      patterns.push('Literature Synthesis')
      return { detectedType: 'Literature Review', detectedLanguage, patterns }
    }

    // Research Proposal detection
    const isResearchProposal =
      /\b(research proposal|proposed research|research questions|significance of the study|timeline|proposed methodology|budget)\b/.test(lowerText)

    if (isResearchProposal) {
      patterns.push('Proposal Elements')
      return { detectedType: 'Research Proposal', detectedLanguage, patterns }
    }

    // Case Study Analysis detection
    const isCaseStudyAnalysis =
      /\b(case study|background|problem statement|proposed solutions|recommendations|implementation plan)\b/.test(lowerText) &&
      !/\\b(business proposal|executive summary|project objectives|timeline|budget|deliverables|stakeholders)\\b/.test(lowerText)

    if (isCaseStudyAnalysis) {
      patterns.push('Case Analysis')
      return { detectedType: 'Case Study Analysis', detectedLanguage, patterns }
    }

    // Annotated Bibliography detection
    const isAnnotatedBibliography =
      /\b(annotated bibliography|citation|annotation|summary and evaluation|relevance to research)\b/.test(lowerText)

    if (isAnnotatedBibliography) {
      patterns.push('Annotations')
      return { detectedType: 'Annotated Bibliography', detectedLanguage, patterns }
    }

    // Book/Article Review detection
    const isBookArticleReview =
      /\b(book review|article review|author's argument|critique|strengths and weaknesses|overall assessment)\b/.test(lowerText)

    if (isBookArticleReview) {
      patterns.push('Critical Review')
      return { detectedType: 'Book/Article Review', detectedLanguage, patterns }
    }

    // Reflection Paper detection
    const isReflectionPaper =
      /\b(reflection paper|personal reflection|lessons learned|growth|personal insights|course impact)\b/.test(lowerText)

    if (isReflectionPaper) {
      patterns.push('Reflective Elements')
      return { detectedType: 'Reflection Paper', detectedLanguage, patterns }
    }

    // Discussion Board Post detection
    const isDiscussionBoardPost =
      /\b(discussion post|forum|reply to|peer response|thread|original post)\b/.test(lowerText)

    if (isDiscussionBoardPost) {
      patterns.push('Forum Post')
      return { detectedType: 'Discussion Board Post', detectedLanguage, patterns }
    }

    // Math/Science Problem Set detection
    const isProblemSet =
      /\b(problem set|homework|equations|solution:|calculate|given:|prove that|derive)\b/.test(lowerText)

    if (isProblemSet) {
      patterns.push('Problem Solutions')
      return { detectedType: 'Math/Science Problem Set', detectedLanguage, patterns }
    }

    // Presentation Outline detection
    const isPresentationOutline =
      /\b(presentation outline|slide \d+|speaker notes|talking points|visual aids|transition)\b/.test(lowerText) &&
      !/\\b(pitch deck|presentation|slide \\d+|the problem|the solution|market size|competitive advantage|business model|go to market)\\b/.test(lowerText)

    if (isPresentationOutline) {
      patterns.push('Slide Outline')
      return { detectedType: 'Presentation Outline', detectedLanguage, patterns }
    }

    // Final Project Documentation detection
    const isFinalProjectDoc =
      /\b(final project|capstone|project architecture|implementation details|challenges faced|future work)\b/.test(lowerText)

    if (isFinalProjectDoc) {
      patterns.push('Project Documentation')
      return { detectedType: 'Final Project Documentation', detectedLanguage, patterns }
    }

    // Group Project Notes detection
    const isGroupProjectNotes =
      /\b(group project|team meeting|task delegation|who is doing what|brainstorming|check-in)\b/.test(lowerText)

    if (isGroupProjectNotes) {
      patterns.push('Group Collaboration')
      return { detectedType: 'Group Project Notes', detectedLanguage, patterns }
    }

    // Debate Preparation Notes detection
    const isDebateNotes =
      /\b(debate|affirmative|negative|rebuttal|opening statement|closing statement|cross-examination)\b/.test(lowerText)

    if (isDebateNotes) {
      patterns.push('Debate Structure')
      return { detectedType: 'Debate Preparation Notes', detectedLanguage, patterns }
    }

    // Class Schedule detection
    const isClassSchedule =
      /\b(class schedule|timetable|monday|tuesday|wednesday|thursday|friday|credits|room|professor)\b/.test(lowerText) &&
      !isSyllabus

    if (isClassSchedule) {
      patterns.push('Schedule')
      return { detectedType: 'Class Schedule', detectedLanguage, patterns }
    }

    // Lecture Notes detection
    const isLectureNotes =
      /\b(lecture notes|class notes|important formulas|key dates|exam prep|chapter \d+)\b/.test(lowerText) &&
      !isStudyGuide && !isLectureTranscript

    if (isLectureNotes) {
      patterns.push('Class Notes')
      return { detectedType: 'Lecture Notes', detectedLanguage, patterns }
    }

    // Personal Statement detection
    const isPersonalStatement =
      /\b(personal statement|motivation letter|statement of purpose|why i want to apply|extracurricular activities|academic goals)\b/.test(lowerText)

    if (isPersonalStatement) {
      patterns.push('Motivation Letter')
      return { detectedType: 'Personal Statement', detectedLanguage, patterns }
    }

    // Internship/Practicum Report detection
    const isInternshipReport =
      /\b(internship report|practicum|supervisor|skills acquired|daily tasks|work environment|professional development)\b/.test(lowerText)

    if (isInternshipReport) {
      patterns.push('Internship Reflection')
      return { detectedType: 'Internship/Practicum Report', detectedLanguage, patterns }
    }

    // Essay detection (Fallback)
    const isEssay =
      /\b(essay|thesis statement|body paragraphs|analytical essay|expository essay|persuasive essay)\b/.test(lowerText) ||
      (/\b(introduction|conclusion|argument)\b/.test(lowerText) && /\b(essay|thesis|paragraph|assignment|prompt)\b/.test(lowerText))

    if (isEssay) {
      patterns.push('Essay Structure')
      return { detectedType: 'Essay', detectedLanguage, patterns }
    }

    // Research Paper detection (Fallback)
    const isResearchPaper =
      (/\b(literature review|research methodology|citations|peer-reviewed|academic paper)\b/.test(lowerText) ||
       (/\b(abstract|methodology|references|discussion|results|conclusion)\b/.test(lowerText) && /\b(research|study|paper|journal|academic|thesis)\b/.test(lowerText))) &&
      !/\b(api|endpoint|swagger|openapi|changelog|readme|const|let|var|function|class|def|import|export|public|private)\b/.test(lowerText)

    if (isResearchPaper) {
      if (/\b(abstract|methodology)\b/.test(lowerText)) patterns.push('Research Structure')
      if (/\b(references|citations)\b/.test(lowerText)) patterns.push('Citations')
      return { detectedType: 'Research Paper', detectedLanguage, patterns }
    }

    // Exam/Quiz detection (Absolute fallback)
    const isExam =
      /\b(exam|quiz|midterm|multiple choice|true or false|fill in the blank|circle the correct answer|choose the best answer)\b/.test(lowerText) ||
      (/\b(test|final|assessment|short answer|matching)\b/.test(lowerText) && /\b(questions|grade|score|student|class|points)\b/.test(lowerText)) ||
      /\b([a-d]\)|[a-d]\.)\s+/i.test(text) // A) B) C) or a. b. c.

    if (isExam) {
      if (/\b(multiple choice|[a-d]\)|[a-d]\.)\b/i.test(text)) patterns.push('MCQ')
      if (/\b(true or false|right or wrong|t\/f)\b/.test(lowerText)) patterns.push('True/False')
      if (/\b(fill in the blank|___|_____|\[blank\])\b/.test(lowerText)) patterns.push('Fill-in-the-blank')
      if (/\b(matching|glossary)\b/.test(lowerText)) patterns.push('Matching')
      if (/\b(essay|short answer)\b/.test(lowerText)) patterns.push('Essay/Short Answer')
      
      return { detectedType: 'Exam/Quiz', detectedLanguage, patterns }
    }

    return null
  }
}

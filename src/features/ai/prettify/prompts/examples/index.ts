import { DocumentType } from '../../document-classifier'

// --- ENGLISH EXAMPLES ---
// Student / Educator
import * as enExam from './student/english/exam'
import * as enResearch from './student/english/research'
import * as enStudyGuide from './student/english/study-guide'
import * as enSyllabus from './student/english/syllabus'
import * as enLectureTranscript from './student/english/lecture-transcript'

// Developer / Technical
import * as enTechDoc from './developer/english/tech-doc'
import * as enCodeSnippet from './developer/english/code-snippet'
import * as enChangelog from './developer/english/changelog'
import * as enSchema from './developer/english/schema'

// Professional / Business
import * as enMeetingNotes from './professional/english/meeting-notes'
import * as enLegal from './professional/english/legal'
import * as enResume from './professional/english/resume'
import * as enInvoice from './professional/english/invoice'
import * as enReport from './professional/english/report'
import * as enFinancial from './professional/english/financial'
import * as enBusinessProposal from './professional/english/business-proposal'
import * as enMarketingBrief from './professional/english/marketing-brief'
import * as enInterviewFeedback from './professional/english/interview-feedback'
import * as enPitchDeck from './professional/english/pitch-deck'
import * as enMedicalReport from './professional/english/medical-report'
import * as enProjectRoadmap from './professional/english/project-roadmap'

// General / Everyday
import * as enRecipe from './general/english/recipe'
import * as enEmail from './general/english/email'
import * as enTravelItinerary from './general/english/travel-itinerary'
import * as enWorkoutPlan from './general/english/workout-plan'
import * as enEventPlan from './general/english/event-plan'
import * as enUnclassified from './general/english/unclassified'

// --- ARABIC EXAMPLES ---
// Student / Educator
import * as arExam from './student/arabic/exam'
import * as arResearch from './student/arabic/research'
import * as arStudyGuide from './student/arabic/study-guide'
import * as arSyllabus from './student/arabic/syllabus'
import * as arLectureTranscript from './student/arabic/lecture-transcript'

// Developer / Technical
import * as arTechDoc from './developer/arabic/tech-doc'
import * as arCodeSnippet from './developer/arabic/code-snippet'
import * as arChangelog from './developer/arabic/changelog'
import * as arSchema from './developer/arabic/schema'

// Professional / Business
import * as arMeetingNotes from './professional/arabic/meeting-notes'
import * as arLegal from './professional/arabic/legal'
import * as arResume from './professional/arabic/resume'
import * as arInvoice from './professional/arabic/invoice'
import * as arReport from './professional/arabic/report'
import * as arFinancial from './professional/arabic/financial'
import * as arBusinessProposal from './professional/arabic/business-proposal'
import * as arMarketingBrief from './professional/arabic/marketing-brief'
import * as arInterviewFeedback from './professional/arabic/interview-feedback'
import * as arPitchDeck from './professional/arabic/pitch-deck'
import * as arMedicalReport from './professional/arabic/medical-report'
import * as arProjectRoadmap from './professional/arabic/project-roadmap'

// General / Everyday
import * as arRecipe from './general/arabic/recipe'
import * as arEmail from './general/arabic/email'
import * as arTravelItinerary from './general/arabic/travel-itinerary'
import * as arWorkoutPlan from './general/arabic/workout-plan'
import * as arEventPlan from './general/arabic/event-plan'
import * as arUnclassified from './general/arabic/unclassified'

export type LanguageType = 'english' | 'arabic'

export const ExampleRegistry: Record<LanguageType, Record<DocumentType, any>> = {
  english: {
    'Exam/Quiz': enExam,
    'Technical Documentation': enTechDoc,
    'Meeting Notes': enMeetingNotes,
    'Legal Document': enLegal,
    'Recipe/Procedure': enRecipe,
    'Resume': enResume,
    'Invoice': enInvoice,
    'Report': enReport,
    'Email Thread': enEmail,
    'Financial Statement': enFinancial,
    'Research Paper': enResearch,
    'Study Guide': enStudyGuide,
    'Business Proposal': enBusinessProposal,
    'Code Snippet': enCodeSnippet,
    'Syllabus': enSyllabus,
    'Lecture Transcript': enLectureTranscript,
    'Changelog': enChangelog,
    'Database Schema': enSchema,
    'Marketing Brief': enMarketingBrief,
    'Interview Feedback': enInterviewFeedback,
    'Pitch Deck': enPitchDeck,
    'Medical Report': enMedicalReport,
    'Project Roadmap': enProjectRoadmap,
    'Travel Itinerary': enTravelItinerary,
    'Workout Plan': enWorkoutPlan,
    'Event Plan': enEventPlan,
    'General Document': enUnclassified
  },
  arabic: {
    'Exam/Quiz': arExam,
    'Technical Documentation': arTechDoc,
    'Meeting Notes': arMeetingNotes,
    'Legal Document': arLegal,
    'Recipe/Procedure': arRecipe,
    'Resume': arResume,
    'Invoice': arInvoice,
    'Report': arReport,
    'Email Thread': arEmail,
    'Financial Statement': arFinancial,
    'Research Paper': arResearch,
    'Study Guide': arStudyGuide,
    'Business Proposal': arBusinessProposal,
    'Code Snippet': arCodeSnippet,
    'Syllabus': arSyllabus,
    'Lecture Transcript': arLectureTranscript,
    'Changelog': arChangelog,
    'Database Schema': arSchema,
    'Marketing Brief': arMarketingBrief,
    'Interview Feedback': arInterviewFeedback,
    'Pitch Deck': arPitchDeck,
    'Medical Report': arMedicalReport,
    'Project Roadmap': arProjectRoadmap,
    'Travel Itinerary': arTravelItinerary,
    'Workout Plan': arWorkoutPlan,
    'Event Plan': arEventPlan,
    'General Document': arUnclassified
  }
}

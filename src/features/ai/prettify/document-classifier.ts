import { EnglishClassifier } from './classifiers/english.classifier'
import { ArabicClassifier } from './classifiers/arabic.classifier'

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
  | 'Research Paper'
  | 'Study Guide'
  | 'Business Proposal'
  | 'Code Snippet'
  | 'Syllabus'
  | 'Lecture Transcript'
  | 'Changelog'
  | 'Database Schema'
  | 'Marketing Brief'
  | 'Interview Feedback'
  | 'Pitch Deck'
  | 'Travel Itinerary'
  | 'Workout Plan'
  | 'Event Plan'
  | 'Medical Report'
  | 'Project Roadmap'
  | 'General Document'

export type LanguageType = 'english' | 'arabic'

export interface DocumentMetadata {
  detectedType: DocumentType
  detectedLanguage: LanguageType
  patterns: string[]
}

export class DocumentClassifier {
  /**
   * Scans raw text to classify the document type and detect specific patterns.
   * This deterministic pre-analysis is used to inject modular rules into the LLM prompt.
   */
  static classifyDocument(text: string): DocumentMetadata {
    const lowerText = text.toLowerCase()
    
    // Language Detection
    const arabicCharCount = (text.match(/[\u0600-\u06FF]/g) || []).length
    const latinCharCount = (text.match(/[a-zA-Z]/g) || []).length
    const detectedLanguage: LanguageType = arabicCharCount > latinCharCount ? 'arabic' : 'english'
    
    if (detectedLanguage === 'arabic') {
      return ArabicClassifier.classify(text, lowerText)
    }

    return EnglishClassifier.classify(text, lowerText)
  }
}

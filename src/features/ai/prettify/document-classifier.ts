import { classifyByLanguage } from './classifiers'
import { detectDocumentLanguage, DocumentLanguage } from '../../../core/utils/language-detector'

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
  | 'Standard Operating Procedure'
  | 'Internal Memo'
  | 'Expense Report'
  | 'Performance Review'
  | 'SWOT Analysis'
  | 'Cost-Benefit Analysis'
  | 'Service Level Agreement'
  | 'Employee Handbook'
  | 'Job Description'
  | 'Onboarding Checklist'
  | 'Sales Playbook'
  | 'Case Study'
  | 'Research Paper'
  | 'Study Guide'
  | 'Business Proposal'
  | 'Code Snippet'
  | 'Syllabus'
  | 'Lecture Transcript'
  | 'Changelog'
  | 'Database Schema'
  | 'Architecture Decision Record'
  | 'Pull Request'
  | 'Bug Report'
  | 'Post-Mortem'
  | 'Runbook'
  | 'Test Plan'
  | 'User Story'
  | 'Security Audit'
  | 'API Reference'
  | 'System Design Document'
  | 'Code Review Feedback'
  | 'Release Notes'
  | 'Sprint Retrospective'
  | 'Daily Standup Notes'
  | 'Readme / Onboarding'
  | 'Database Migration Plan'
  | 'Contributing Guidelines'
  | 'Environment Setup Guide'
  | 'Marketing Brief'
  | 'Interview Feedback'
  | 'Pitch Deck'
  | 'Travel Itinerary'
  | 'Workout Plan'
  | 'Event Plan'
  | 'Medical Report'
  | 'Project Roadmap'
  | 'Personal Budget'
  | 'To-Do List'
  | 'Cover Letter'
  | 'Journal Entry'
  | 'Packing List'
  | 'Product/Media Review'
  | 'Complaint Letter'
  | 'Newsletter'
  | 'Personal Health Record'
  | 'Lease/Rental Agreement'
  | 'Essay'
  | 'Lab Report'
  | 'Literature Review'
  | 'Research Proposal'
  | 'Case Study Analysis'
  | 'Annotated Bibliography'
  | 'Book/Article Review'
  | 'Reflection Paper'
  | 'Discussion Board Post'
  | 'Math/Science Problem Set'
  | 'Presentation Outline'
  | 'Final Project Documentation'
  | 'Group Project Notes'
  | 'Debate Preparation Notes'
  | 'Class Schedule'
  | 'Lecture Notes'
  | 'Personal Statement'
  | 'Internship/Practicum Report'
  | 'General Document'

export type LanguageType = DocumentLanguage

export interface DocumentMetadata {
  detectedType: DocumentType
  detectedLanguage: LanguageType
  patterns: string[]
  orchestratorTags?: string[]
  cognitiveLoad?: 'Light' | 'Medium' | 'Heavy' | null
}

export class DocumentClassifier {
  /**
   * Scans raw text to classify the document type and detect specific patterns.
   * This deterministic pre-analysis is used to inject modular rules into the LLM prompt.
   */
  static classifyDocument(text: string, userPersona: string = 'general'): DocumentMetadata {
    const lowerText = text.toLowerCase()
    
    // Language Detection
    const detectedLanguage: LanguageType = detectDocumentLanguage(text)
    
    return classifyByLanguage(text, lowerText, detectedLanguage, userPersona)
  }
}

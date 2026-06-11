import { classifyByLanguage } from './classifiers'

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
  static classifyDocument(text: string, userPersona: string = 'general'): DocumentMetadata {
    const lowerText = text.toLowerCase()
    
    // Language Detection
    const arabicCharCount = (text.match(/[\u0600-\u06FF]/g) || []).length
    const latinCharCount = (text.match(/[a-zA-Z]/g) || []).length
    const detectedLanguage: LanguageType = arabicCharCount > latinCharCount ? 'arabic' : 'english'
    
    return classifyByLanguage(text, lowerText, detectedLanguage, userPersona)
  }
}

import { DocumentType } from '../../../document-classifier.js'

export const professionalExamples = {
  english: {
    'Meeting Notes': () => import('./english/meeting-notes.js'),
    'Legal Document': () => import('./english/legal.js'),
    'Resume': () => import('./english/resume.js'),
    'Invoice': () => import('./english/invoice.js'),
    'Report': () => import('./english/report.js'),
    'Financial Statement': () => import('./english/financial.js'),
    'Business Proposal': () => import('./english/business-proposal.js'),
    'Marketing Brief': () => import('./english/marketing-brief.js'),
    'Interview Feedback': () => import('./english/interview-feedback.js'),
    'Pitch Deck': () => import('./english/pitch-deck.js'),
    'Medical Report': () => import('./english/medical-report.js'),
    'Project Roadmap': () => import('./english/project-roadmap.js'),
  } as Partial<Record<DocumentType, () => Promise<any>>>,

  arabic: {
    'Meeting Notes': () => import('./arabic/meeting-notes.js'),
    'Legal Document': () => import('./arabic/legal.js'),
    'Resume': () => import('./arabic/resume.js'),
    'Invoice': () => import('./arabic/invoice.js'),
    'Report': () => import('./arabic/report.js'),
    'Financial Statement': () => import('./arabic/financial.js'),
    'Business Proposal': () => import('./arabic/business-proposal.js'),
    'Marketing Brief': () => import('./arabic/marketing-brief.js'),
    'Interview Feedback': () => import('./arabic/interview-feedback.js'),
    'Pitch Deck': () => import('./arabic/pitch-deck.js'),
    'Medical Report': () => import('./arabic/medical-report.js'),
    'Project Roadmap': () => import('./arabic/project-roadmap.js'),
  } as Partial<Record<DocumentType, () => Promise<any>>>
};

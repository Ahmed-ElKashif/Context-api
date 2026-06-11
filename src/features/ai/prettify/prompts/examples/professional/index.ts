import { DocumentType } from '../../../document-classifier.js'

export const professionalExamples = {
  english: {
    'Meeting Notes': async () => require('./english/meeting-notes'),
    'Legal Document': async () => require('./english/legal'),
    'Resume': async () => require('./english/resume'),
    'Invoice': async () => require('./english/invoice'),
    'Report': async () => require('./english/report'),
    'Financial Statement': async () => require('./english/financial'),
    'Business Proposal': async () => require('./english/business-proposal'),
    'Marketing Brief': async () => require('./english/marketing-brief'),
    'Interview Feedback': async () => require('./english/interview-feedback'),
    'Pitch Deck': async () => require('./english/pitch-deck'),
    'Medical Report': async () => require('./english/medical-report'),
    'Project Roadmap': async () => require('./english/project-roadmap'),
  } as Partial<Record<DocumentType, () => Promise<any>>>,

  arabic: {
    'Meeting Notes': async () => require('./arabic/meeting-notes'),
    'Legal Document': async () => require('./arabic/legal'),
    'Resume': async () => require('./arabic/resume'),
    'Invoice': async () => require('./arabic/invoice'),
    'Report': async () => require('./arabic/report'),
    'Financial Statement': async () => require('./arabic/financial'),
    'Business Proposal': async () => require('./arabic/business-proposal'),
    'Marketing Brief': async () => require('./arabic/marketing-brief'),
    'Interview Feedback': async () => require('./arabic/interview-feedback'),
    'Pitch Deck': async () => require('./arabic/pitch-deck'),
    'Medical Report': async () => require('./arabic/medical-report'),
    'Project Roadmap': async () => require('./arabic/project-roadmap'),
  } as Partial<Record<DocumentType, () => Promise<any>>>
};

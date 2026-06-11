import { DocumentType } from '../../../document-classifier.js'

export const generalExamples = {
  english: {
    'Recipe/Procedure': () => import('./english/recipe.js'),
    'Email Thread': () => import('./english/email.js'),
    'Travel Itinerary': () => import('./english/travel-itinerary.js'),
    'Workout Plan': () => import('./english/workout-plan.js'),
    'Event Plan': () => import('./english/event-plan.js'),
    'General Document': () => import('./english/unclassified.js'),
  } as Partial<Record<DocumentType, () => Promise<any>>>,

  arabic: {
    'Recipe/Procedure': () => import('./arabic/recipe.js'),
    'Email Thread': () => import('./arabic/email.js'),
    'Travel Itinerary': () => import('./arabic/travel-itinerary.js'),
    'Workout Plan': () => import('./arabic/workout-plan.js'),
    'Event Plan': () => import('./arabic/event-plan.js'),
    'General Document': () => import('./arabic/unclassified.js'),
  } as Partial<Record<DocumentType, () => Promise<any>>>
};

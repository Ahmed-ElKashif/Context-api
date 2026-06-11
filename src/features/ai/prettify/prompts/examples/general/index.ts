import { DocumentType } from '../../../document-classifier.js'

export const generalExamples = {
  english: {
    'Recipe/Procedure': async () => require('./english/recipe'),
    'Email Thread': async () => require('./english/email'),
    'Travel Itinerary': async () => require('./english/travel-itinerary'),
    'Workout Plan': async () => require('./english/workout-plan'),
    'Event Plan': async () => require('./english/event-plan'),
    'General Document': async () => require('./english/unclassified'),
  } as Partial<Record<DocumentType, () => Promise<any>>>,

  arabic: {
    'Recipe/Procedure': async () => require('./arabic/recipe'),
    'Email Thread': async () => require('./arabic/email'),
    'Travel Itinerary': async () => require('./arabic/travel-itinerary'),
    'Workout Plan': async () => require('./arabic/workout-plan'),
    'Event Plan': async () => require('./arabic/event-plan'),
    'General Document': async () => require('./arabic/unclassified'),
  } as Partial<Record<DocumentType, () => Promise<any>>>
};

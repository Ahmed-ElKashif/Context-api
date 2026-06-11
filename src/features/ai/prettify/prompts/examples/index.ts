import { DocumentType } from '../../document-classifier.js'
import { studentExamples } from './student/index.js'
import { developerExamples } from './developer/index.js'
import { professionalExamples } from './professional/index.js'
import { generalExamples } from './general/index.js'

export type LanguageType = 'english' | 'arabic'
export type LazyExample = () => Promise<{ instructions?: string, example: any }>

export const ExampleRegistry: Record<LanguageType, Record<DocumentType, LazyExample>> = {
  english: {
    ...studentExamples.english,
    ...developerExamples.english,
    ...professionalExamples.english,
    ...generalExamples.english,
  } as Record<DocumentType, LazyExample>,
  
  arabic: {
    ...studentExamples.arabic,
    ...developerExamples.arabic,
    ...professionalExamples.arabic,
    ...generalExamples.arabic,
  } as Record<DocumentType, LazyExample>
}

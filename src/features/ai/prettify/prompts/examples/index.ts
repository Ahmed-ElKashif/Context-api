import { DocumentType } from '../../document-classifier'
import { studentExamples } from './student'
import { developerExamples } from './developer'
import { professionalExamples } from './professional'
import { generalExamples } from './general'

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

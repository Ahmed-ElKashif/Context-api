import { DocumentMetadata, LanguageType } from '../document-classifier'
import { StudentEnglishClassifier } from './student/english.classifier'
import { StudentArabicClassifier } from './student/arabic.classifier'
import { DeveloperEnglishClassifier } from './developer/english.classifier'
import { DeveloperArabicClassifier } from './developer/arabic.classifier'
import { ProfessionalEnglishClassifier } from './professional/english.classifier'
import { ProfessionalArabicClassifier } from './professional/arabic.classifier'
import { GeneralEnglishClassifier } from './general/english.classifier'
import { GeneralArabicClassifier } from './general/arabic.classifier'

type PersonaKey = 'student' | 'developer' | 'professional' | 'general'
type ClassifierFn = (text: string, lowerText: string) => DocumentMetadata | null

const classifierRegistry: Record<PersonaKey, Record<LanguageType, ClassifierFn>> = {
  student:      { english: StudentEnglishClassifier.classify, arabic: StudentArabicClassifier.classify },
  developer:    { english: DeveloperEnglishClassifier.classify, arabic: DeveloperArabicClassifier.classify },
  professional: { english: ProfessionalEnglishClassifier.classify, arabic: ProfessionalArabicClassifier.classify },
  general:      { english: GeneralEnglishClassifier.classify, arabic: GeneralArabicClassifier.classify },
}

const defaultOrder: PersonaKey[] = ['student', 'developer', 'professional', 'general']

export function classifyByLanguage(
  text: string,
  lowerText: string,
  language: LanguageType,
  userPersona: string = 'general'
): DocumentMetadata {
  // 1. Build the priority chain: user's persona FIRST, then the rest
  const persona = (userPersona as PersonaKey) || 'general'
  const orderedPersonas = persona !== 'general'
    ? [persona, ...defaultOrder.filter(p => p !== persona)]  // user's persona first
    : defaultOrder                                            // default order

  // 2. Run classifiers in priority order
  for (const personaKey of orderedPersonas) {
    const classify = classifierRegistry[personaKey]?.[language]
    if (classify) {
      const result = classify(text, lowerText)
      if (result) return result  // First match wins
    }
  }

  // 3. Ultimate fallback (should never reach here since General always matches)
  return { detectedType: 'General Document', detectedLanguage: language, patterns: ['Standard Flow'] }
}

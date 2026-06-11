export type DocumentLanguage = 'english' | 'arabic'

/**
 * Detects the primary language of a text by comparing Arabic vs Latin character counts.
 * Used by both the Orchestrator and Prettify pipelines.
 */
export function detectDocumentLanguage(text: string): DocumentLanguage {
  const arabicCharCount = (text.match(/[\u0600-\u06FF]/g) || []).length
  const latinCharCount  = (text.match(/[a-zA-Z]/g) || []).length
  return arabicCharCount > latinCharCount ? 'arabic' : 'english'
}

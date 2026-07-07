export type DocumentLanguage = 'english' | 'arabic'

/**
 * Detects the primary language of a text by comparing Arabic vs Latin character counts.
 * Used by both the Orchestrator and Prettify pipelines.
 *
 * Only samples the first 5000 characters to avoid blocking the event loop
 * on very large documents (the intro is always sufficient for detection).
 */
export function detectDocumentLanguage(text: string): DocumentLanguage {
  const sample = text.slice(0, 5000)
  const arabicCharCount = (sample.match(/[\u0600-\u06FF]/g) || []).length
  const latinCharCount  = (sample.match(/[a-zA-Z]/g) || []).length
  return arabicCharCount > latinCharCount ? 'arabic' : 'english'
}

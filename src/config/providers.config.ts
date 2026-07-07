/**
 * @description AI Model Configuration — OpenAI + Groq + Cohere (post-ITI migration).
 *
 * Every model ID resolves from env vars. No tier abstraction, no provider routing.
 * ModelRegistry reads these directly and constructs ChatOpenAI / ChatGroq instances.
 *
 * To swap any model: update the corresponding env var in .env — zero code changes.
 */

// Kept for provider.factory.ts backward compatibility — ModelRegistry no longer uses this.
export type SupportedProvider =
  | 'bedrock'
  | 'openai'
  | 'groq'
  | 'huggingface'
  | 'ollama'
  | 'openai-compatible'
  | 'iti-gateway'

export const AI_MODELS = {
  // ─── OpenAI ────────────────────────────────────────────────────────────────
  OPENAI_DEFAULT:   process.env.OPENAI_DEFAULT_MODEL   || 'gpt-4o-mini',
  OPENAI_POWERFUL:  process.env.OPENAI_POWERFUL_MODEL  || 'gpt-4o',
  OPENAI_EMBEDDING: process.env.OPENAI_EMBEDDING_MODEL || 'text-embedding-3-small',

  // ─── Groq ──────────────────────────────────────────────────────────────────
  GROQ_VERSATILE:   process.env.GROQ_VERSATILE_COMPARISON_MODEL || 'llama-3.3-70b-versatile',
  GROQ_INSTANT:     process.env.GROQ_INSTANT_COMPARISON_MODEL   || 'llama-3.1-8b-instant',
  GROQ_VISION:      process.env.GROQ_VIRTUAL_CORTEX_MODEL       || 'meta-llama/llama-4-scout-17b-16e-instruct',

  // ─── Cohere ────────────────────────────────────────────────────────────────
  COHERE_RERANK:    process.env.COHERE_RERANK_MODEL || 'rerank-v3.5',
} as const

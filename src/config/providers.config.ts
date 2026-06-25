/**
 * @description AI Provider Configuration — the ONLY place model strings live.
 *
 * To swap any model:    update the MODEL env var.
 * To swap any provider: update the PROVIDER_* env var.
 * No service file, no registry file, needs to change.
 *
 * Supported providers: 'bedrock' | 'openai' | 'groq' | 'huggingface' | 'ollama' | 'openai-compatible' | 'iti-gateway'
 *
 * Tier philosophy:
 *  FAST         — Sub-2s, low cost. For high-volume extraction & classification.
 *  DEFAULT      — Balanced quality. For chat, planning, complex structured output.
 *  POWERFUL     — Maximum reasoning. Use sparingly for deep analysis.
 *  VISION       — Primary multimodal. For OCR and image understanding.
 *  BUDGET_VISION— Fallback multimodal. Fast, cheap vision.
 *  EMBEDDING    — Vector embeddings for semantic search.
 *  RERANK       — Purpose-built cross-encoder for RAG re-ranking.
 */

export type SupportedProvider =
  | 'bedrock'
  | 'openai'
  | 'groq'
  | 'huggingface'
  | 'ollama'
  | 'openai-compatible'  // Any provider with an OpenAI-compatible REST API
  | 'iti-gateway'        // ITI SBG custom gateway (sbg_ key, non-standard endpoints)

export const AI_PROVIDERS: Record<string, SupportedProvider> = {
  FAST:          (process.env.PROVIDER_FAST          || 'iti-gateway') as SupportedProvider,
  DEFAULT:       (process.env.PROVIDER_DEFAULT       || 'iti-gateway') as SupportedProvider,
  POWERFUL:      (process.env.PROVIDER_POWERFUL      || 'iti-gateway') as SupportedProvider,
  VISION:        (process.env.PROVIDER_VISION        || 'iti-gateway') as SupportedProvider,
  BUDGET_VISION: (process.env.PROVIDER_BUDGET_VISION || 'iti-gateway') as SupportedProvider,
  EMBEDDING:     (process.env.PROVIDER_EMBEDDING     || 'iti-gateway') as SupportedProvider,
  RERANK:        (process.env.PROVIDER_RERANK        || 'iti-gateway') as SupportedProvider,
}

export const AI_MODELS = {
  FAST:          process.env.FAST_MODEL          || 'anthropic.claude-haiku-4-5-20251001-v1:0',
  DEFAULT:       process.env.DEFAULT_MODEL       || 'anthropic.claude-sonnet-4-6',
  POWERFUL:      process.env.POWERFUL_MODEL      || 'anthropic.claude-opus-4-7',
  VISION:        process.env.VISION_MODEL        || 'anthropic.claude-sonnet-4-6',
  BUDGET_VISION: process.env.BUDGET_VISION_MODEL || 'global.amazon.nova-2-lite-v1:0',
  EMBEDDING:     process.env.EMBEDDING_MODEL     || 'amazon.nova-2-multimodal-embeddings-v1:0',
  RERANK:        process.env.RERANK_MODEL        || 'us.cohere.embed-v4:0',
} as const

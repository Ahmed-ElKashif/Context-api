/**
 * @description AI Provider Configuration — the ONLY place model strings live.
 *
 * To swap any model:    update the MODEL env var.
 * To swap any provider: update the PROVIDER_* env var.
 * No service file, no registry file, needs to change.
 *
 * Supported providers: 'bedrock' | 'openai' | 'groq' | 'huggingface' | 'ollama' | 'openai-compatible'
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
  | 'openai-compatible' // Any provider with an OpenAI-compatible REST API

export const AI_PROVIDERS: Record<string, SupportedProvider> = {
  FAST:          (process.env.PROVIDER_FAST          || 'bedrock') as SupportedProvider,
  DEFAULT:       (process.env.PROVIDER_DEFAULT       || 'bedrock') as SupportedProvider,
  POWERFUL:      (process.env.PROVIDER_POWERFUL      || 'bedrock') as SupportedProvider,
  VISION:        (process.env.PROVIDER_VISION        || 'bedrock') as SupportedProvider,
  BUDGET_VISION: (process.env.PROVIDER_BUDGET_VISION || 'bedrock') as SupportedProvider,
  EMBEDDING:     (process.env.PROVIDER_EMBEDDING     || 'bedrock') as SupportedProvider,
  RERANK:        (process.env.PROVIDER_RERANK        || 'cohere')  as SupportedProvider,
}

export const AI_MODELS = {
  FAST:          process.env.FAST_MODEL          || 'anthropic.claude-haiku-4-5',
  DEFAULT:       process.env.DEFAULT_MODEL       || 'anthropic.claude-sonnet-4-6',
  POWERFUL:      process.env.POWERFUL_MODEL      || 'anthropic.claude-opus-4-6',
  VISION:        process.env.VISION_MODEL        || 'anthropic.claude-sonnet-4-6',
  BUDGET_VISION: process.env.BUDGET_VISION_MODEL || 'amazon.nova-lite-v1:0',
  EMBEDDING:     process.env.EMBEDDING_MODEL     || 'amazon.titan-embed-image-v1',
  RERANK:        process.env.RERANK_MODEL        || 'cohere.rerank-v3-5:0',
} as const

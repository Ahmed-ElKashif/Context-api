import { ChatBedrockConverse, BedrockEmbeddings } from '@langchain/aws'
import { ChatOpenAI, OpenAIEmbeddings } from '@langchain/openai'
import { ChatGroq } from '@langchain/groq'
import { HuggingFaceInference } from '@langchain/community/llms/hf'
import { ChatOllama } from '@langchain/ollama'
import { BaseChatModel } from '@langchain/core/language_models/chat_models'
import { Embeddings } from '@langchain/core/embeddings'
import { BaseMessage, AIMessage, SystemMessage } from '@langchain/core/messages'
import { ChatResult } from '@langchain/core/outputs'
import { CallbackManagerForLLMRun } from '@langchain/core/callbacks/manager'
import { JsonOutputParser } from '@langchain/core/output_parsers'
import { RunnableLambda } from '@langchain/core/runnables'
import { GoogleGenerativeAIEmbeddings } from '@langchain/google-genai'
import { SupportedProvider } from './providers.config'
import axios from 'axios'

export interface ModelOptions {
  temperature?: number
  maxTokens?: number
  maxRetries?: number
  /** Injected fallback model — only consumed by ItiGatewayChatModel. Ignored by all other providers. */
  fallbackModel?: BaseChatModel
  /** Injected fallback embedding model - only consumed by ItiGatewayEmbeddings. */
  fallbackEmbeddings?: Embeddings
}

interface ItiModelOptions extends ModelOptions {
  appendJsonInstruction?: boolean
  /** Optional BaseChatModel (e.g. Groq) to call when the ITI gateway is unavailable */
  fallbackModel?: BaseChatModel
}

// ─── ITI Gateway Chat Model ────────────────────────────────────────────────────
// Thin LangChain adapter for ITI's non-standard /api/v1/student/chat endpoint.
// Supports both /chat (text) and /multimodal-chat (text + images) automatically.
class ItiGatewayChatModel extends BaseChatModel {
  private modelId: string
  private temperature: number
  private maxTokens: number | undefined
  private appendJsonInstruction: boolean
  private fallbackModel: BaseChatModel | undefined

  constructor(modelId: string, opts: ItiModelOptions = {}) {
    super({})
    this.modelId   = modelId
    this.temperature = opts.temperature ?? 0.4
    this.maxTokens   = opts.maxTokens
    this.appendJsonInstruction = opts.appendJsonInstruction ?? false
    this.fallbackModel = opts.fallbackModel
  }

  _llmType(): string { return 'iti-gateway' }

  private get _baseUrl(): string {
    const raw = process.env.ITI_BASE_URL || 'http://apiaccess.iti.net.eg'
    try {
      return new URL(raw).origin
    } catch {
      return raw.replace(/\/$/, '')
    }
  }

  private get _apiKey(): string {
    return process.env.ITI_API_KEY || ''
  }

  /** Convert LangChain messages → ITI payload format */
  private _buildMessages(messages: BaseMessage[]): { role: string; content: unknown }[] {
    return messages.map((msg) => {
      const role =
        msg._getType() === 'human' ? 'user' :
        msg._getType() === 'system' ? 'system' : 'assistant'

      // Pass content as-is — handles strings AND multimodal arrays (text + image_url)
      return { role, content: msg.content }
    })
  }

  /** Detect if any message contains image content → route to multimodal endpoint */
  private _hasImages(messages: BaseMessage[]): boolean {
    return messages.some((m) =>
      Array.isArray(m.content) &&
      (m.content as Array<{ type: string }>).some((p) => p.type === 'image_url')
    )
  }

  async _generate(
    messages: BaseMessage[],
    _options: this['ParsedCallOptions'],
    _runManager?: CallbackManagerForLLMRun
  ): Promise<ChatResult> {
    const endpoint = this._hasImages(messages)
      ? `${this._baseUrl}/api/v1/student/multimodal-chat`
      : `${this._baseUrl}/api/v1/student/chat`

    const JSON_INSTRUCTION = 'You MUST respond with valid JSON only. No markdown, no code fences, no explanation — just a raw JSON object.'

    // When used via withStructuredOutput(), prepend a JSON-only system instruction
    // so Claude returns raw JSON without markdown fences or explanation.
    const effectiveMessages = this.appendJsonInstruction
      ? [
          { role: 'system', content: JSON_INSTRUCTION },
          ...this._buildMessages(messages)
        ]
      : this._buildMessages(messages)

    const payload: Record<string, unknown> = {
      model:       this.modelId,
      messages:    effectiveMessages,
      temperature: this.temperature,
    }
    if (this.maxTokens) payload.max_tokens = this.maxTokens

    try {
      const response = await axios.post(endpoint, payload, {
        headers: {
          Authorization: `Bearer ${this._apiKey}`,
          'Content-Type': 'application/json',
        },
        timeout: 120_000,
      })

      // ITI gateway returns OpenAI-shaped response
      const choice = response.data.choices?.[0]
      const text   = choice?.message?.content ?? ''
      return {
        generations: [{ text, message: new AIMessage(text) }],
        llmOutput:   { usage: response.data.usage },
      }
    } catch (ititError: any) {
      // ─── Groq fallback for plain .invoke() calls (chat, streaming, etc.) ────────────
      // For withStructuredOutput() calls, fallback is handled at the chain level
      // (see withStructuredOutput override) so we never reach here from those.
      if (this.fallbackModel) {
        const status = ititError?.response?.status
        console.warn(`[ITI Gateway] Primary call failed (HTTP ${status ?? 'timeout'}) → Groq fallback activated.`)
        // Inject JSON instruction for Groq too when in structured-output mode
        const fallbackMessages = this.appendJsonInstruction
          ? [new SystemMessage(JSON_INSTRUCTION), ...messages]
          : messages
        const aiMsg = await this.fallbackModel.invoke(fallbackMessages)
        const text  = typeof aiMsg.content === 'string' ? aiMsg.content : JSON.stringify(aiMsg.content)
        return {
          generations: [{ text, message: aiMsg }],
          llmOutput:   {},
        }
      }
      throw ititError
    }
  }

  /**
   * withStructuredOutput for ITI gateway.
   *
   * Strategy:
   *  - Primary: Create a JSON-mode ITI model + JsonOutputParser (prompt-injection approach)
   *  - Fallback: If ITI fails, delegate to Groq's NATIVE withStructuredOutput (tool-calling)
   *    Groq's tool-calling guarantees the exact Zod schema is respected — no wrong key names.
   *
   * The returned Runnable behaves identically to a native withStructuredOutput result.
   */
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  override withStructuredOutput<RunOutput extends Record<string, any>>(
    schema: unknown,
    options?: unknown
  ): any {
    // ─ ITI chain: JSON-instruction model + parser ─────────────────────────────────
    // Set fallbackModel=undefined: for structured output we handle fallback at
    // the chain level below so _generate() never fires its own fallback path here.
    const itiJsonModel = new ItiGatewayChatModel(this.modelId, {
      temperature: this.temperature,
      maxTokens:   this.maxTokens,
      appendJsonInstruction: true,
      fallbackModel: undefined,
    })
    const itiChain = itiJsonModel.pipe(new JsonOutputParser<RunOutput>())

    if (!this.fallbackModel) return itiChain

    // ─ Groq fallback chain: native withStructuredOutput (tool-calling) ─────────
    // ChatGroq.withStructuredOutput uses function-calling → schema is always exact.
    const groqChain = this.fallbackModel.withStructuredOutput(schema as any, options as any)

    // ─ Resilient chain: try ITI, then Groq ──────────────────────────────────
    return new RunnableLambda({
      func: async (input: any) => {
        try {
          return await itiChain.invoke(input)
        } catch (err: any) {
          const status = err?.response?.status
          console.warn(`[ITI wSO] ITI failed (HTTP ${status ?? 'error'}) → Groq withStructuredOutput fallback.`)
          return await groqChain.invoke(input)
        }
      }
    })
  }
}

// ─── ITI Gateway Embeddings ────────────────────────────────────────────────────
// Thin adapter for ITI's /api/v1/student/embed endpoint.
class ItiGatewayEmbeddings extends Embeddings {
  private modelId: string
  private fallbackEmbeddings?: Embeddings

  constructor(modelId: string, opts: ModelOptions = {}) {
    super({})
    this.modelId = modelId
    this.fallbackEmbeddings = opts.fallbackEmbeddings
  }

  private get _baseUrl(): string {
    const raw = process.env.ITI_BASE_URL || 'http://apiaccess.iti.net.eg'
    try {
      return new URL(raw).origin
    } catch {
      return raw.replace(/\/$/, '')
    }
  }

  private get _apiKey(): string {
    return process.env.ITI_API_KEY || ''
  }

  private async _embed(inputs: string[]): Promise<number[][]> {
    try {
      const promises = inputs.map(async (text) => {
        const response = await axios.post(
          `${this._baseUrl}/api/v1/student/embed`,
          { model_id: this.modelId, texts: [text] },
          {
            headers: {
              Authorization: `Bearer ${this._apiKey}`,
              'Content-Type': 'application/json',
            },
            timeout: 60_000,
          }
        )
        // OpenAI-shaped: { data: [{ embedding: number[] }] }
        return (response.data.data as Array<{ embedding: number[] }>)[0].embedding
      })
      return await Promise.all(promises)
    } catch (error: any) {
      if (this.fallbackEmbeddings) {
        const status = error?.response?.status
        console.warn(`[ITI Gateway] Primary embedding call failed (HTTP ${status ?? 'timeout'}) → Fallback activated.`)
        return this.fallbackEmbeddings.embedDocuments(inputs)
      }
      throw error
    }
  }

  async embedDocuments(texts: string[]): Promise<number[][]> {
    return this._embed(texts)
  }

  async embedQuery(text: string): Promise<number[]> {
    const results = await this._embed([text])
    return results[0]
  }
}

// ─── Provider Factory ──────────────────────────────────────────────────────────
export class ProviderFactory {
  /**
   * Returns a LangChain BaseChatModel for any supported provider.
   *
   * To add a new provider:
   *  1. Add its name to SupportedProvider in providers.config.ts
   *  2. Add a case block here with the correct LangChain adapter
   *  3. That is it — zero service files change.
   */
  static createChatModel(
    provider: SupportedProvider,
    modelId: string,
    options: ModelOptions = {}
  ): BaseChatModel {
    // Pull out fallbackModel before spreading into provider constructors.
    // Only ItiGatewayChatModel uses it — other providers would throw on unknown props.
    const { fallbackModel, ...providerOptions } = options

    switch (provider) {
      case 'iti-gateway':
        // ITI SBG custom gateway — single sbg_ key, non-standard REST endpoints
        return new ItiGatewayChatModel(modelId, { ...providerOptions, fallbackModel })

      case 'bedrock':
        return new ChatBedrockConverse({
          model: modelId,
          region: process.env.AWS_REGION || 'us-east-1',
          credentials: {
            accessKeyId:     process.env.AWS_ACCESS_KEY_ID!,
            secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY!,
          },
          ...providerOptions,
        })

      case 'openai':
        return new ChatOpenAI({
          model: modelId,
          apiKey: process.env.OPENAI_API_KEY,
          ...providerOptions,
        })

      case 'groq':
        return new ChatGroq({
          model: modelId,
          apiKey: process.env.GROQ_API_KEY,
          ...providerOptions,
        })

      case 'huggingface':
        return new HuggingFaceInference({
          model: modelId,
          apiKey: process.env.HUGGINGFACE_API_KEY,
          ...providerOptions,
        }) as unknown as BaseChatModel

      case 'ollama':
        // Local Ollama — no API key needed
        return new ChatOllama({
          model: modelId,
          baseUrl: process.env.OLLAMA_BASE_URL || 'http://localhost:11434',
          ...providerOptions,
        })

      case 'openai-compatible':
        // Together AI, Mistral, Fireworks, LM Studio, vLLM, etc.
        return new ChatOpenAI({
          model: modelId,
          apiKey: process.env.OPENAI_COMPATIBLE_API_KEY,
          configuration: { baseURL: process.env.OPENAI_COMPATIBLE_BASE_URL },
          ...providerOptions,
        })

      default:
        throw new Error(
          `[ProviderFactory] Unknown provider: "${provider}". Add it to providers.config.ts and provider.factory.ts.`
        )
    }
  }

  static createEmbeddings(provider: SupportedProvider | 'google-genai', modelId: string, options: ModelOptions = {}): Embeddings {
    const { fallbackEmbeddings, ...providerOptions } = options

    switch (provider) {
      case 'iti-gateway':
        return new ItiGatewayEmbeddings(modelId, { ...providerOptions, fallbackEmbeddings })

      case 'bedrock':
        return new BedrockEmbeddings({
          model: modelId,
          region: process.env.AWS_REGION || 'us-east-1',
          credentials: {
            accessKeyId:     process.env.AWS_ACCESS_KEY_ID!,
            secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY!,
          },
        })

      case 'openai':
      case 'openai-compatible':
        return new OpenAIEmbeddings({
          model: modelId,
          apiKey: process.env.OPENAI_API_KEY || process.env.OPENAI_COMPATIBLE_API_KEY,
          configuration: provider === 'openai-compatible'
            ? { baseURL: process.env.OPENAI_COMPATIBLE_BASE_URL }
            : undefined,
        })

      case 'google-genai':
        return new GoogleGenerativeAIEmbeddings({
          model: modelId,
          apiKey: process.env.GEMINI_API_KEY,
        })

      default:
        throw new Error(`[ProviderFactory] Embedding not supported for provider: "${provider}".`)
    }
  }
}

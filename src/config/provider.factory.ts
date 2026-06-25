import { ChatBedrockConverse, BedrockEmbeddings } from '@langchain/aws'
import { ChatOpenAI, OpenAIEmbeddings } from '@langchain/openai'
import { ChatGroq } from '@langchain/groq'
import { HuggingFaceInference } from '@langchain/community/llms/hf'
import { ChatOllama } from '@langchain/ollama'
import { BaseChatModel } from '@langchain/core/language_models/chat_models'
import { Embeddings } from '@langchain/core/embeddings'
import { BaseMessage, AIMessage, HumanMessage, SystemMessage } from '@langchain/core/messages'
import { ChatResult } from '@langchain/core/outputs'
import { CallbackManagerForLLMRun } from '@langchain/core/callbacks/manager'
import { SupportedProvider } from './providers.config'
import axios from 'axios'

export interface ModelOptions {
  temperature?: number
  maxTokens?: number
  maxRetries?: number
}

// ─── ITI Gateway Chat Model ────────────────────────────────────────────────────
// Thin LangChain adapter for ITI's non-standard /api/v1/student/chat endpoint.
// Supports both /chat (text) and /multimodal-chat (text + images) automatically.
class ItiGatewayChatModel extends BaseChatModel {
  private modelId: string
  private temperature: number
  private maxTokens: number | undefined

  constructor(modelId: string, opts: ModelOptions = {}) {
    super({})
    this.modelId   = modelId
    this.temperature = opts.temperature ?? 0.4
    this.maxTokens   = opts.maxTokens
  }

  _llmType(): string { return 'iti-gateway' }

  private get _baseUrl(): string {
    return (process.env.ITI_BASE_URL || 'http://apiaccess.iti.net.eg/student').replace(/\/$/, '')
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

    const payload: Record<string, unknown> = {
      model:       this.modelId,
      messages:    this._buildMessages(messages),
      temperature: this.temperature,
    }
    if (this.maxTokens) payload.max_tokens = this.maxTokens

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
  }
}

// ─── ITI Gateway Embeddings ────────────────────────────────────────────────────
// Thin adapter for ITI's /api/v1/student/embed endpoint.
class ItiGatewayEmbeddings extends Embeddings {
  private modelId: string

  constructor(modelId: string) {
    super({})
    this.modelId = modelId
  }

  private get _baseUrl(): string {
    return (process.env.ITI_BASE_URL || 'http://apiaccess.iti.net.eg/student').replace(/\/$/, '')
  }

  private get _apiKey(): string {
    return process.env.ITI_API_KEY || ''
  }

  private async _embed(inputs: string[]): Promise<number[][]> {
    const response = await axios.post(
      `${this._baseUrl}/api/v1/student/embed`,
      { model: this.modelId, input: inputs },
      {
        headers: {
          Authorization: `Bearer ${this._apiKey}`,
          'Content-Type': 'application/json',
        },
        timeout: 60_000,
      }
    )
    // OpenAI-shaped: { data: [{ embedding: number[] }] }
    return (response.data.data as Array<{ embedding: number[] }>).map((d) => d.embedding)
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
    switch (provider) {
      case 'iti-gateway':
        // ITI SBG custom gateway — single sbg_ key, non-standard REST endpoints
        return new ItiGatewayChatModel(modelId, options)

      case 'bedrock':
        return new ChatBedrockConverse({
          model: modelId,
          region: process.env.AWS_REGION || 'us-east-1',
          credentials: {
            accessKeyId:     process.env.AWS_ACCESS_KEY_ID!,
            secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY!,
          },
          ...options,
        })

      case 'openai':
        return new ChatOpenAI({
          model: modelId,
          apiKey: process.env.OPENAI_API_KEY,
          ...options,
        })

      case 'groq':
        return new ChatGroq({
          model: modelId,
          apiKey: process.env.GROQ_API_KEY,
          ...options,
        })

      case 'huggingface':
        return new HuggingFaceInference({
          model: modelId,
          apiKey: process.env.HUGGINGFACE_API_KEY,
          ...options,
        }) as unknown as BaseChatModel

      case 'ollama':
        // Local Ollama — no API key needed
        return new ChatOllama({
          model: modelId,
          baseUrl: process.env.OLLAMA_BASE_URL || 'http://localhost:11434',
          ...options,
        })

      case 'openai-compatible':
        // Together AI, Mistral, Fireworks, LM Studio, vLLM, etc.
        return new ChatOpenAI({
          model: modelId,
          apiKey: process.env.OPENAI_COMPATIBLE_API_KEY,
          configuration: { baseURL: process.env.OPENAI_COMPATIBLE_BASE_URL },
          ...options,
        })

      default:
        throw new Error(
          `[ProviderFactory] Unknown provider: "${provider}". Add it to providers.config.ts and provider.factory.ts.`
        )
    }
  }

  static createEmbeddings(provider: SupportedProvider, modelId: string): Embeddings {
    switch (provider) {
      case 'iti-gateway':
        return new ItiGatewayEmbeddings(modelId)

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

      default:
        throw new Error(`[ProviderFactory] Embedding not supported for provider: "${provider}".`)
    }
  }
}

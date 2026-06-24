import { ChatBedrockConverse, BedrockEmbeddings } from '@langchain/aws'
import { ChatOpenAI, OpenAIEmbeddings } from '@langchain/openai'
import { ChatGroq } from '@langchain/groq'
import { HuggingFaceInference } from '@langchain/community/llms/hf'
import { ChatOllama } from '@langchain/ollama'
import { BaseChatModel } from '@langchain/core/language_models/chat_models'
import { Embeddings } from '@langchain/core/embeddings'
import { SupportedProvider } from './providers.config'

export interface ModelOptions {
  temperature?: number
  maxTokens?: number
  maxRetries?: number
}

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

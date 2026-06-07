import { ChatOpenAI, OpenAIEmbeddings } from '@langchain/openai'
import { ChatGroq } from '@langchain/groq'
import { OrchestratorService } from '../features/ai/agents/orchestrator.service'
import { SynthesizerAgent } from '../features/ai/agents/synthesizer.service'
import { CognitiveLoadService } from '../features/ai/agents/cognitive-load.service'
import { VisualCortexService } from '../features/ai/agents/visual-cortex.service'
import { DeepThinkerService } from '../features/comparison/deep-thinker.service'
import { EmbeddingService } from '../features/ai/search/vector.service'
import { FolderOrganizerService } from '../features/ai/organizer/folder-organizer.service'
import { FolderProposerService } from '../features/ai/organizer/folder-proposer.service'
import { DocumentChatService } from '../features/documents/chat/document-chat.service'
import { ComparisonService } from '../features/comparison/comparison.service'
import { PrettifyAgentService } from '../features/ai/prettify/prettify-agent.service'

/**
 * @description Central model registry. Instantiates all LangChain model objects once
 * at server startup and injects them into every AI service via static init() setters.
 *
 * WHY: Enforces SRP — no service constructs its own model.
 * TESTING: In unit tests, bypass this and call Service.init(mockModel) directly in beforeEach().
 *
 * @example
 * // In server.ts — after dotenv loads, before app.listen()
 * ModelRegistry.initialize()
 */
export class ModelRegistry {
  static documentChatService: DocumentChatService
  static deepThinkerService: DeepThinkerService
  static orchestratorService: OrchestratorService
  static synthesizerAgent: SynthesizerAgent
  static cognitiveLoadService: CognitiveLoadService
  static visualCortexService: VisualCortexService
  static embeddingService: EmbeddingService
  static folderOrganizerService: FolderOrganizerService
  static folderProposerService: FolderProposerService
  static comparisonService: ComparisonService
  static prettifyAgentService: PrettifyAgentService

  static initialize(): void {
    // ─── Orchestrator (GPT-4o-mini — classify, tag, summarize) ─────────────────
    this.orchestratorService = new OrchestratorService(
      new ChatOpenAI({
        model: 'gpt-4o-mini',
        temperature: 0.3
      })
    )

    // ─── Synthesizer (GPT-4o-mini — bulk document synthesis) ───────────────────
    this.synthesizerAgent = new SynthesizerAgent(
      new ChatOpenAI({
        model: 'gpt-4o-mini',
        temperature: 0.3,
        maxTokens: 400 // Matches the prompt's 200-250 word constraint
      })
    )

    // ─── Cognitive Load (GPT-4o-mini — reading complexity scoring) ─────────────
    this.cognitiveLoadService = new CognitiveLoadService(
      new ChatOpenAI({
        apiKey: process.env.OPENAI_API_KEY,
        model: 'gpt-4o-mini',
        temperature: 0.3
      })
    )

    // ─── Visual Cortex (Groq Llama Vision primary, GPT-4o-mini fallback) ───────
    this.visualCortexService = new VisualCortexService(
      // PRIMARY: Groq Llama Vision via OpenAI-compatible endpoint
      new ChatOpenAI({
        apiKey: process.env.GROQ_API_KEY,
        configuration: {
          baseURL: 'https://api.groq.com/openai/v1'
        },
        model: process.env.GROQ_VIRTUAL_CORTEX_MODEL || 'meta-llama/llama-4-scout-17b-16e-instruct',
        temperature: 0.1,
        maxRetries: 1
      }),
      // FALLBACK: Official OpenAI
      new ChatOpenAI({
        apiKey: process.env.OPENAI_API_KEY,
        model: 'gpt-4o-mini',
        temperature: 0.1,
        maxRetries: 2
      })
    )

    // ─── Deep Thinker (Groq 70B → Groq 8B → GPT-4o-mini) ──────────────────────
    this.deepThinkerService = new DeepThinkerService(
      // PRIMARY: 70B "Professor"
      new ChatGroq({
        apiKey: process.env.GROQ_API_KEY,
        model: process.env.GROQ_VERSATILE_COMPARISON_MODEL || 'llama-3.3-70b-versatile',
        temperature: 0.3
      }),
      // FALLBACK: 8B "Fast Student"
      new ChatGroq({
        apiKey: process.env.GROQ_API_KEY,
        model: process.env.GROQ_INSTANT_COMPARISON_MODEL || 'llama-3.1-8b-instant',
        temperature: 0.3
      }),
      // LAST RESORT: GPT-4o-mini — activated only if both Groq models fail
      new ChatOpenAI({
        model: 'gpt-4o-mini',
        temperature: 0.3
      })
    )

    // ─── Embedding Service (text-embedding-3-small + ReRanker) ──────────────────
    this.embeddingService = new EmbeddingService(
      new OpenAIEmbeddings({
        model: 'text-embedding-3-small',
        dimensions: 1536
      }),
      new ChatOpenAI({
        model: 'gpt-4o-mini',
        temperature: 0,
        maxRetries: 1
      })
    )

    // ─── Folder Organizer (GPT-4o-mini — semantic folder proposals via AI) ────────
    this.folderOrganizerService = new FolderOrganizerService(
      new ChatOpenAI({
        model: 'gpt-4o-mini',
        temperature: 0.3
      })
    )

    // ─── Folder Proposer (GPT-4o-mini — full-library semantic tree proposal) ───
    this.folderProposerService = new FolderProposerService(
      new ChatOpenAI({
        model: 'gpt-4o-mini',
        temperature: 0.3
      })
    )

    // ─── DocumentChatService (GPT-4o-mini — RAG chat with individual documents) ────
    this.documentChatService = new DocumentChatService(
      new ChatOpenAI({
        model: 'gpt-4o-mini',
        temperature: 0.4 // Locked to 0.4 for consistent conversational RAG
      }).withFallbacks([
        new ChatGroq({
          apiKey: process.env.GROQ_API_KEY,
          model: 'llama-3.1-8b-instant',
          temperature: 0.4
        })
      ])
    )

    // ─── ComparisonService (GPT-4o-mini — RAG chat with dual compared documents) ────
    this.comparisonService = new ComparisonService(
      new ChatOpenAI({
        model: 'gpt-4o-mini',
        temperature: 0.4 // Locked to 0.4 for consistent conversational RAG
      }).withFallbacks([
        new ChatGroq({
          apiKey: process.env.GROQ_API_KEY,
          model: 'llama-3.1-8b-instant',
          temperature: 0.4
        })
      ])
    )

    // ─── Prettify Agent (GPT-4o-mini — structured document formatting) ──────
    this.prettifyAgentService = new PrettifyAgentService(
      new ChatOpenAI({
        model: 'gpt-4o-mini',
        temperature: 0.1, // Low — structured output must be deterministic
        maxTokens: 4096 // Explicitly capped for JSON output
      })
    )

    console.log('[ModelRegistry] ✅ All AI models initialized successfully.')
  }
}

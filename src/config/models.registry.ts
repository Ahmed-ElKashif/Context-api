import { AI_MODELS } from './providers.config'
import { ChatOpenAI, OpenAIEmbeddings } from '@langchain/openai'
import { ChatGroq } from '@langchain/groq'
import { CohereClient } from 'cohere-ai'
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
import { PromptGuardService } from '../features/ai/security/prompt-guard.service'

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
    // ─── Resolve all model IDs from env ──────────────────────────────────────
    const openAiDefault  = AI_MODELS.OPENAI_DEFAULT
    const openAiPowerful = AI_MODELS.OPENAI_POWERFUL
    const openAiEmbed    = AI_MODELS.OPENAI_EMBEDDING

    const groqVersatile  = AI_MODELS.GROQ_VERSATILE
    const groqInstant    = AI_MODELS.GROQ_INSTANT
    const groqVision     = AI_MODELS.GROQ_VISION

    const cohereRerank   = AI_MODELS.COHERE_RERANK

    // ─── Semantic Guardrail ─────────────────────────────────────────────────
    // Uses gpt-4o-mini at temp 0 for deterministic SAFE/UNSAFE classification
    PromptGuardService.setGuardModel(
      new ChatOpenAI({ model: openAiDefault, temperature: 0 })
    )

    // ─── Orchestrator ───────────────────────────────────────────────────────
    this.orchestratorService = new OrchestratorService(
      new ChatOpenAI({ model: openAiDefault, temperature: 0.3 })
    )

    // ─── Synthesizer ────────────────────────────────────────────────────────
    this.synthesizerAgent = new SynthesizerAgent(
      new ChatOpenAI({ model: openAiDefault, temperature: 0.3, maxTokens: 400 })
    )

    // ─── Cognitive Load ─────────────────────────────────────────────────────
    this.cognitiveLoadService = new CognitiveLoadService(
      new ChatOpenAI({ model: openAiDefault, temperature: 0.3 })
    )

    // ─── Folder Organizer ───────────────────────────────────────────────────
    this.folderOrganizerService = new FolderOrganizerService(
      new ChatOpenAI({ model: openAiDefault, temperature: 0.3 })
    )

    // ─── Folder Proposer ────────────────────────────────────────────────────
    this.folderProposerService = new FolderProposerService(
      new ChatOpenAI({ model: openAiDefault, temperature: 0.1 })
    )

    // ─── Prettify Agent ─────────────────────────────────────────────────────
    this.prettifyAgentService = new PrettifyAgentService(
      new ChatOpenAI({ model: openAiDefault, temperature: 0.1, maxTokens: 4096 })
    )

    // ─── Document Chat ──────────────────────────────────────────────────────
    this.documentChatService = new DocumentChatService(
      new ChatOpenAI({ model: openAiDefault, temperature: 0.4 }).withFallbacks([
        new ChatGroq({ model: groqInstant, temperature: 0.4 })
      ])
    )

    // ─── Comparison Service ─────────────────────────────────────────────────
    this.comparisonService = new ComparisonService(
      new ChatOpenAI({ model: openAiDefault, temperature: 0.4 }).withFallbacks([
        new ChatGroq({ model: groqInstant, temperature: 0.4 })
      ])
    )

    // ─── Visual Cortex ──────────────────────────────────────────────────────
    this.visualCortexService = new VisualCortexService(
      // PRIMARY: Groq Llama Vision via OpenAI-compatible endpoint
      new ChatOpenAI({
        apiKey: process.env.GROQ_API_KEY,
        configuration: { baseURL: 'https://api.groq.com/openai/v1' },
        model: groqVision,
        temperature: 0.1,
        maxRetries: 1
      }),
      // FALLBACK: OpenAI gpt-4o-mini
      new ChatOpenAI({ model: openAiDefault, temperature: 0.1, maxRetries: 2 })
    )

    // ─── Deep Thinker ───────────────────────────────────────────────────────
    this.deepThinkerService = new DeepThinkerService(
      new ChatGroq({ model: groqVersatile,   temperature: 0.3 }), // PRIMARY:      70B Professor
      new ChatGroq({ model: groqInstant,     temperature: 0.3 }), // SECONDARY:    8B Fast Student
      new ChatOpenAI({ model: openAiPowerful, temperature: 0.3 }) // LAST RESORT:  gpt-4o
    )

    // ─── Embedding + Reranker ───────────────────────────────────────────────
    this.embeddingService = new EmbeddingService(
      new OpenAIEmbeddings({ model: openAiEmbed, dimensions: 1536 }),
      new CohereClient({ token: process.env.COHERE_API_KEY }),
      cohereRerank // injected model string — EmbeddingService no longer hardcodes it
    )

    console.log('[ModelRegistry] ✅ All AI models initialized.')
    console.log(`  DEFAULT   -> openai/${openAiDefault}`)
    console.log(`  POWERFUL  -> openai/${openAiPowerful}`)
    console.log(`  EMBED     -> openai/${openAiEmbed}`)
    console.log(`  RERANK    -> cohere/${cohereRerank}`)
    console.log(`  VISION    -> groq/${groqVision}`)
    console.log(`  THINKER   -> groq/${groqVersatile} → groq/${groqInstant} → openai/${openAiPowerful}`)
    console.log(`  GUARD     -> openai/${openAiDefault} (semantic guardrail)`)
  }
}

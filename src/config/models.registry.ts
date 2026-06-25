import { AI_MODELS, AI_PROVIDERS } from './providers.config'
import { ProviderFactory } from './provider.factory'
import { BaseChatModel } from '@langchain/core/language_models/chat_models'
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
    // ─── Primary ITI models ────────────────────────────────────────────────────
    const fastModel    = ProviderFactory.createChatModel(AI_PROVIDERS.FAST,          AI_MODELS.FAST,          { temperature: 0.3 })
    const defaultModel = ProviderFactory.createChatModel(AI_PROVIDERS.DEFAULT,       AI_MODELS.DEFAULT,       { temperature: 0.4 })
    const powerModel   = ProviderFactory.createChatModel(AI_PROVIDERS.POWERFUL,      AI_MODELS.POWERFUL,      { temperature: 0.3 })
    const visionModel  = ProviderFactory.createChatModel(AI_PROVIDERS.VISION,        AI_MODELS.VISION,        { temperature: 0.1, maxRetries: 1 })
    const budgetVision = ProviderFactory.createChatModel(AI_PROVIDERS.BUDGET_VISION, AI_MODELS.BUDGET_VISION, { temperature: 0.1, maxRetries: 2 })

    // ─── Groq fallbacks (activated when ITI budget runs out or gateway is down) ─
    const groqFast    = ProviderFactory.createChatModel('groq', AI_MODELS.GROQ_FALLBACK_FAST,     { temperature: 0.3 })
    const groqDefault = ProviderFactory.createChatModel('groq', AI_MODELS.GROQ_FALLBACK_DEFAULT,  { temperature: 0.4 })
    const groqPower   = ProviderFactory.createChatModel('groq', AI_MODELS.GROQ_FALLBACK_POWERFUL, { temperature: 0.3 })

    // ─── Resilient models: ITI primary → Groq fallback ────────────────────────
    // Cast to BaseChatModel: RunnableWithFallbacks is a behavioral superset at runtime.
    const resilientFast    = fastModel.withFallbacks([groqFast])    as unknown as BaseChatModel
    const resilientDefault = defaultModel.withFallbacks([groqDefault]) as unknown as BaseChatModel
    const resilientPower   = powerModel.withFallbacks([groqPower])   as unknown as BaseChatModel
    const resilientVision  = visionModel.withFallbacks([groqDefault]) as unknown as BaseChatModel
    const resilientBudget  = budgetVision.withFallbacks([groqFast])  as unknown as BaseChatModel

    this.orchestratorService     = new OrchestratorService(resilientFast)
    this.synthesizerAgent        = new SynthesizerAgent(resilientFast)
    this.cognitiveLoadService    = new CognitiveLoadService(resilientFast)
    this.folderOrganizerService  = new FolderOrganizerService(resilientFast)
    this.folderProposerService   = new FolderProposerService(
      ProviderFactory.createChatModel(AI_PROVIDERS.DEFAULT, AI_MODELS.DEFAULT, { temperature: 0.1 })
        .withFallbacks([groqDefault]) as unknown as BaseChatModel
    )
    this.prettifyAgentService    = new PrettifyAgentService(
      ProviderFactory.createChatModel(AI_PROVIDERS.DEFAULT, AI_MODELS.DEFAULT, { temperature: 0.1, maxTokens: 4096 })
        .withFallbacks([groqDefault]) as unknown as BaseChatModel
    )
    this.documentChatService     = new DocumentChatService(resilientDefault)
    this.comparisonService       = new ComparisonService(resilientDefault)
    this.visualCortexService     = new VisualCortexService(resilientVision, resilientBudget)
    this.deepThinkerService      = new DeepThinkerService(resilientPower, resilientDefault, resilientFast)

    this.embeddingService        = new EmbeddingService(
      ProviderFactory.createEmbeddings(AI_PROVIDERS.EMBEDDING, AI_MODELS.EMBEDDING),
      new CohereClient({ token: process.env.COHERE_API_KEY })
    )

    console.log('[ModelRegistry] ✅ All AI models initialized with Groq fallbacks.')
    console.log(`  FAST     -> ${AI_PROVIDERS.FAST}/${AI_MODELS.FAST} | fallback: groq/${AI_MODELS.GROQ_FALLBACK_FAST}`)
    console.log(`  DEFAULT  -> ${AI_PROVIDERS.DEFAULT}/${AI_MODELS.DEFAULT} | fallback: groq/${AI_MODELS.GROQ_FALLBACK_DEFAULT}`)
    console.log(`  POWERFUL -> ${AI_PROVIDERS.POWERFUL}/${AI_MODELS.POWERFUL} | fallback: groq/${AI_MODELS.GROQ_FALLBACK_POWERFUL}`)
  }

}

import { AI_MODELS, AI_PROVIDERS } from './providers.config'
import { ProviderFactory } from './provider.factory'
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
    const fastModel    = ProviderFactory.createChatModel(AI_PROVIDERS.FAST,          AI_MODELS.FAST,          { temperature: 0.3 })
    const defaultModel = ProviderFactory.createChatModel(AI_PROVIDERS.DEFAULT,       AI_MODELS.DEFAULT,       { temperature: 0.4 })
    const powerModel   = ProviderFactory.createChatModel(AI_PROVIDERS.POWERFUL,      AI_MODELS.POWERFUL,      { temperature: 0.3 })
    const visionModel  = ProviderFactory.createChatModel(AI_PROVIDERS.VISION,        AI_MODELS.VISION,        { temperature: 0.1, maxRetries: 1 })
    const budgetVision = ProviderFactory.createChatModel(AI_PROVIDERS.BUDGET_VISION, AI_MODELS.BUDGET_VISION, { temperature: 0.1, maxRetries: 2 })

    this.orchestratorService     = new OrchestratorService(fastModel)
    this.synthesizerAgent        = new SynthesizerAgent(fastModel)
    this.cognitiveLoadService    = new CognitiveLoadService(fastModel)
    this.folderOrganizerService  = new FolderOrganizerService(fastModel)
    this.folderProposerService   = new FolderProposerService(
      ProviderFactory.createChatModel(AI_PROVIDERS.DEFAULT, AI_MODELS.DEFAULT, { temperature: 0.1 })
    )
    this.prettifyAgentService    = new PrettifyAgentService(
      ProviderFactory.createChatModel(AI_PROVIDERS.DEFAULT, AI_MODELS.DEFAULT, { temperature: 0.1, maxTokens: 4096 })
    )
    this.documentChatService     = new DocumentChatService(defaultModel.withFallbacks([fastModel]))
    this.comparisonService       = new ComparisonService(defaultModel.withFallbacks([fastModel]))
    this.visualCortexService     = new VisualCortexService(visionModel, budgetVision)
    this.deepThinkerService      = new DeepThinkerService(powerModel, defaultModel, fastModel)

    this.embeddingService        = new EmbeddingService(
      ProviderFactory.createEmbeddings(AI_PROVIDERS.EMBEDDING, AI_MODELS.EMBEDDING),
      new CohereClient({ token: process.env.COHERE_API_KEY })
    )

    console.log('[ModelRegistry] ✅ All AI models initialized successfully.')
    console.log(`  FAST     -> ${AI_PROVIDERS.FAST}/${AI_MODELS.FAST}`)
    console.log(`  DEFAULT  -> ${AI_PROVIDERS.DEFAULT}/${AI_MODELS.DEFAULT}`)
    console.log(`  POWERFUL -> ${AI_PROVIDERS.POWERFUL}/${AI_MODELS.POWERFUL}`)
  }
}

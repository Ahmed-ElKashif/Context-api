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
    // Groq fallbacks - real ChatGroq instances, injected into ITI models
    const groqFast    = ProviderFactory.createChatModel('groq', AI_MODELS.GROQ_FALLBACK_FAST,     { temperature: 0.3 })
    const groqDefault = ProviderFactory.createChatModel('groq', AI_MODELS.GROQ_FALLBACK_DEFAULT,  { temperature: 0.4 })
    const groqPower   = ProviderFactory.createChatModel('groq', AI_MODELS.GROQ_FALLBACK_POWERFUL, { temperature: 0.3 })
    const groqVision  = ProviderFactory.createChatModel('groq', AI_MODELS.GROQ_FALLBACK_VISION,   { temperature: 0.1 })

    // ITI models with Groq baked in as fallbackModel
    // ItiGatewayChatModel._generate() catches ITI errors and falls back to groq.invoke()
    // These remain real BaseChatModel instances so withStructuredOutput() works
    const fastModel    = ProviderFactory.createChatModel(AI_PROVIDERS.FAST,          AI_MODELS.FAST,          { temperature: 0.3, fallbackModel: groqFast    })
    const defaultModel = ProviderFactory.createChatModel(AI_PROVIDERS.DEFAULT,       AI_MODELS.DEFAULT,       { temperature: 0.4, fallbackModel: groqDefault })
    const powerModel   = ProviderFactory.createChatModel(AI_PROVIDERS.POWERFUL,      AI_MODELS.POWERFUL,      { temperature: 0.3, fallbackModel: groqPower   })
    const visionModel  = ProviderFactory.createChatModel(AI_PROVIDERS.VISION,        AI_MODELS.VISION,        { temperature: 0.1, maxRetries: 1, fallbackModel: groqVision })
    const budgetVision = ProviderFactory.createChatModel(AI_PROVIDERS.BUDGET_VISION, AI_MODELS.BUDGET_VISION, { temperature: 0.1, maxRetries: 2, fallbackModel: groqVision })

    this.orchestratorService    = new OrchestratorService(fastModel)
    this.synthesizerAgent       = new SynthesizerAgent(fastModel)
    this.cognitiveLoadService   = new CognitiveLoadService(fastModel)
    this.folderOrganizerService = new FolderOrganizerService(fastModel)
    this.folderProposerService  = new FolderProposerService(
      ProviderFactory.createChatModel(AI_PROVIDERS.DEFAULT, AI_MODELS.DEFAULT, { temperature: 0.1, fallbackModel: groqDefault })
    )
    this.prettifyAgentService   = new PrettifyAgentService(
      ProviderFactory.createChatModel(AI_PROVIDERS.DEFAULT, AI_MODELS.DEFAULT, { temperature: 0.1, maxTokens: 4096, fallbackModel: groqDefault })
    )
    this.documentChatService    = new DocumentChatService(defaultModel)
    this.comparisonService      = new ComparisonService(defaultModel)
    this.visualCortexService    = new VisualCortexService(visionModel, budgetVision)
    this.deepThinkerService     = new DeepThinkerService(powerModel, defaultModel, fastModel)

    const geminiEmbeddings = ProviderFactory.createEmbeddings('google-genai', 'gemini-embedding-001')
    
    this.embeddingService       = new EmbeddingService(
      ProviderFactory.createEmbeddings(AI_PROVIDERS.EMBEDDING, AI_MODELS.EMBEDDING, { fallbackEmbeddings: geminiEmbeddings }),
      new CohereClient({ token: process.env.COHERE_API_KEY })
    )

    console.log('[ModelRegistry] All AI models initialized (Groq fallback baked into each ITI model).')
    console.log(`  FAST     -> ${AI_PROVIDERS.FAST}/${AI_MODELS.FAST} | fallback: groq/${AI_MODELS.GROQ_FALLBACK_FAST}`)
    console.log(`  DEFAULT  -> ${AI_PROVIDERS.DEFAULT}/${AI_MODELS.DEFAULT} | fallback: groq/${AI_MODELS.GROQ_FALLBACK_DEFAULT}`)
    console.log(`  POWERFUL -> ${AI_PROVIDERS.POWERFUL}/${AI_MODELS.POWERFUL} | fallback: groq/${AI_MODELS.GROQ_FALLBACK_POWERFUL}`)
  }
}

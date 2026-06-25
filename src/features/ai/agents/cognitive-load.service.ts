import { SystemMessage, HumanMessage } from '@langchain/core/messages'
import { BaseChatModel } from '@langchain/core/language_models/chat_models'
import { Runnable } from '@langchain/core/runnables'
import { z } from 'zod'
import { DocumentModel } from '../../documents/document.model'
import { DocumentPreviewService, SupportedFileType } from '../pipeline/document-preview.service'

// 1. Define the Structured Output Schema
const CognitiveLoadSchema = z.object({
  load: z.enum(['Light', 'Medium', 'Heavy']).describe('Categorize the reading difficulty.'),
  score: z
    .number()
    .min(1)
    .max(10)
    .describe('A score from 1 (easy) to 10 (highly dense/technical).'),
  reason: z.string().describe('A 1-sentence explanation of why it received this score.')
})

export type CognitiveLoadResult = z.infer<typeof CognitiveLoadSchema>

export class CognitiveLoadService {
  constructor(private readonly model: BaseChatModel) {}

  /**
   * Evaluates the text and returns structured cognitive load metrics.
   */
  async evaluateText(
    text: string | undefined, 
    fileType: SupportedFileType,
    orchestratorContext?: { summary?: string; tags?: string[]; contentType?: string }
  ): Promise<CognitiveLoadResult> {
    if (!text || text.trim().length === 0) {
      return { load: 'Light', score: 1, reason: 'Document is empty or mostly images.' }
    }

    const sampleText = DocumentPreviewService.buildPreview(text, fileType, 4000)

    const systemMessage = new SystemMessage(`
      ═══ ROLE ═══
      You are an expert linguistics and reading-comprehension analyst.

      ═══ DOCUMENT CONTEXT (from prior AI analysis) ═══
      - Document Type: ${orchestratorContext?.contentType || 'Unknown'}
      - Key Topics: ${orchestratorContext?.tags?.join(', ') || 'Not available'}
      - Summary: ${(orchestratorContext?.summary || '').substring(0, 200)}

      Use this context to calibrate jargon assessment.
      Domain-specific terms expected in a "${orchestratorContext?.contentType || 'Unknown'}" are NOT jargon for its intended audience.

      ═══ TASK ═══
      Analyze the provided text sample and determine its cognitive load.

      ═══ EVALUATION CRITERIA ═══
      1. Jargon density — frequency of specialized or technical terminology.
      2. Sentence complexity — average length, nested clauses, passive voice frequency.
      3. Subject matter accessibility — how much prior knowledge is assumed?

      ═══ REMINDER ═══
      Return a single structured response: { load, score (1-10), reason (1 sentence) }.
    `)

    const humanMessage = new HumanMessage(`TEXT SAMPLE:\n\n${sampleText}`)

    const llm = this.model.withStructuredOutput(CognitiveLoadSchema)

    try {
      return (await llm.invoke([systemMessage, humanMessage], { timeout: 20_000 })) as CognitiveLoadResult
    } catch (error: any) {
      console.warn('[CognitiveLoadService] Tool calling failed. Retrying with plain JSON fallback...', error?.message)

      try {
        const plainSystemMessage = new SystemMessage(
          systemMessage.content +
          `\n\nCRITICAL: You must return ONLY a raw JSON object wrapped in a markdown code block (\`\`\`json ... \`\`\`). Do not add any conversational text. The JSON must exactly match this format: {"load": "Light" | "Medium" | "Heavy", "score": number, "reason": "string"}`
        )

        const fallbackResponse = await this.model.invoke([plainSystemMessage, humanMessage], { timeout: 20_000 })
        const content = typeof fallbackResponse.content === 'string' ? fallbackResponse.content : ''
        
        const jsonMatch = content.match(/```(?:json)?\s*([\s\S]*?)\s*```/) || content.match(/{[\s\S]*}/)
        if (!jsonMatch) throw new Error('No JSON found in fallback response')

        const parsed = JSON.parse(jsonMatch[1] || jsonMatch[0])
        return CognitiveLoadSchema.parse(parsed)
      } catch (fallbackErr) {
        console.error('[CognitiveLoad] Plain JSON fallback also failed:', fallbackErr)
        return { load: 'Medium', score: 5, reason: 'AI analysis failed; defaulted to Medium.' }
      }
    }
  }

  /**
   * 🚜 BACKFILL JOB: Scans the DB for documents missing advanced analysis and updates them.
   */
  async backfillExistingDocuments(): Promise<void> {
    console.log(`[Backfill] Starting Cognitive Load backfill job...`)

    const docsToUpdate = await DocumentModel.find({
      $or: [
        { cognitiveScore: { $exists: false } },
        { cognitiveScore: 1, cognitiveReason: { $exists: false } }
      ],
      extractedText: { $exists: true, $ne: '' }
    })

    console.log(`[Backfill] Found ${docsToUpdate.length} documents to analyze.`)

    const BATCH_SIZE = 50
    let successCount = 0
    let operations = []

    for (const doc of docsToUpdate) {
      console.log(`[Backfill] Analyzing: "${doc.title}"...`)

      // Backfill assumes TextSnippet if type is missing to avoid crashing
      const fileType = (doc as any).fileType || 'TextSnippet'
      const analysis = await this.evaluateText(doc.extractedText, fileType)

      operations.push({
        updateOne: {
          filter: { _id: doc._id },
          update: {
            $set: {
              cognitiveLoad: analysis.load,
              cognitiveScore: analysis.score,
              cognitiveReason: analysis.reason
            }
          }
        }
      })

      successCount++

      // Execute bulkWrite every BATCH_SIZE
      if (operations.length >= BATCH_SIZE) {
        await DocumentModel.bulkWrite(operations)
        operations = []
        // Brief pause to respect OpenAI rate limits
        await new Promise((resolve) => setTimeout(resolve, 1000))
      }
    }

    // Flush remaining operations
    if (operations.length > 0) {
      await DocumentModel.bulkWrite(operations)
    }

    console.log(`[Backfill] Complete! Successfully updated ${successCount} documents.`)
  }
}

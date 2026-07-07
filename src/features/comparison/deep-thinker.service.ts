import { BaseChatModel } from '@langchain/core/language_models/chat_models'
import { SystemMessage, HumanMessage } from '@langchain/core/messages'
import { JsonOutputParser } from '@langchain/core/output_parsers'
import { z } from 'zod'
import { DocumentModel } from '../documents/document.model'
import { DocumentPreviewService, SupportedFileType } from '../ai/pipeline/document-preview.service'

// 1. Define the Comparison Output Schema
const ComparisonSchema = z.object({
  synthesis: z
    .string()
    .describe(
      'A comprehensive executive summary (4-6 sentences) detailing how the documents compare, highlighting the most critical shifts, themes, and strategic implications.'
    ),
  similarityPercentage: z
    .number()
    .min(0)
    .max(100)
    .describe('An estimated percentage of semantic similarity between 0 and 100.'),
  similarities: z.array(z.string()).describe('Key shared concepts between the two documents.'),
  differences: z.array(z.string()).describe('Key differences between the two documents.'),
  uniqueToA: z.array(z.string()).describe('Important points found ONLY in Document A (Base File).'),
  uniqueToB: z
    .array(z.string())
    .describe('Important points found ONLY in Document B (Comparison File).')
})

export type ComparisonResult = z.infer<typeof ComparisonSchema> & {
  _warning?: string
}

// Last Resort removed from global scope to avoid test errors.
// These models are injected via constructor.

// Per-document character budget for comparison.
// Two documents share the same context window, so each gets half the orchestrator's
// 80k default (50k each = 100k combined ≈ 25k tokens — safe across all three models).
const MAX_COMPARISON_CHARS_PER_DOC = 50_000

export class DeepThinkerService {
  // ==========================================
  // INJECTED MODELS
  // ==========================================

  constructor(
    private readonly primaryLlm: BaseChatModel,
    private readonly fallbackLlm: BaseChatModel,
    private readonly lastResortLlm: BaseChatModel
  ) {}

  async compareDocuments(
    userId: string,
    docIdA: string,
    docIdB: string
  ): Promise<ComparisonResult> {
    const [docA, docB] = await Promise.all([
      DocumentModel.findOne({ _id: docIdA, user: userId }),
      DocumentModel.findOne({ _id: docIdB, user: userId })
    ])

    if (!docA || !docB) throw new Error('Documents not found or unauthorized.')

    // Build a token-safe preview of each document.
    // Each document gets MAX_COMPARISON_CHARS_PER_DOC (50k chars) so that
    // both together stay well within the 128k context limit of all three models.
    // The fileType drives the sampling strategy (windowed text vs. schema-first Excel).
    const previewA = DocumentPreviewService.buildPreview(
      docA.extractedText || '',
      docA.fileType as SupportedFileType,
      MAX_COMPARISON_CHARS_PER_DOC
    )
    const previewB = DocumentPreviewService.buildPreview(
      docB.extractedText || '',
      docB.fileType as SupportedFileType,
      MAX_COMPARISON_CHARS_PER_DOC
    )

    console.log(
      `[DeepThinker] Input sizes — A: ${previewA.length.toLocaleString()} chars, B: ${previewB.length.toLocaleString()} chars (combined: ${(previewA.length + previewB.length).toLocaleString()})`
    )

    const parser = new JsonOutputParser<ComparisonResult>()
    const humanMessage = new HumanMessage(`
      ═══ DOCUMENT A — PRE-ANALYZED METADATA ═══
      Title: ${docA.title}
      Type: ${docA.contentType || docA.fileType}
      Summary: ${docA.summary || 'No summary available.'}
      Tags: ${docA.tags?.join(', ') || 'None'}
      Cognitive Load: ${docA.cognitiveLoad || 'Unknown'} (${docA.cognitiveScore || 'N/A'}/10)

      DOCUMENT A:
      ${previewA}

      ═══ DOCUMENT B — PRE-ANALYZED METADATA ═══
      Title: ${docB.title}
      Type: ${docB.contentType || docB.fileType}
      Summary: ${docB.summary || 'No summary available.'}
      Tags: ${docB.tags?.join(', ') || 'None'}
      Cognitive Load: ${docB.cognitiveLoad || 'Unknown'} (${docB.cognitiveScore || 'N/A'}/10)

      DOCUMENT B:
      ${previewB}
    `)

    const tier1SystemMessage = new SystemMessage(`
      <ROLE>
      You are a premier document analyst specializing in comparative data extraction and high-level strategic synthesis.
      </ROLE>

      <CONTEXT>
      Each document includes a PRE-ANALYZED metadata header with its summary, tags, and cognitive load from a prior AI analysis.
      Use this metadata to understand the big picture quickly, then focus your detailed analysis on the raw text.
      </CONTEXT>

      <TASK>
      Produce a premier-tier comparative synthesis of Documents A and B. Identify critical similarities, differences, and unique attributes.
      Provide high-value business/academic insights regarding the shifts between the two documents.
      </TASK>

      <OUTPUT_FORMAT>
      Return ONLY a raw JSON object. No introductory text. No markdown. No code fences.
      {
        "synthesis": "A comprehensive 4-6 sentence executive summary of the critical shifts, themes, and strategic implications",
        "similarityPercentage": number (0-100),
        "similarities": ["..."],
        "differences": ["..."],
        "uniqueToA": ["..."],
        "uniqueToB": ["..."]
      }
      </OUTPUT_FORMAT>

      <LANGUAGE>
      Detect the primary language of both documents. Write ALL JSON string values in that same language.
      </LANGUAGE>

      <REMINDER>
      RAW JSON ONLY. No markdown. No code fences. No explanation. Match documents' language.
      </REMINDER>
    `)

    const tier2SystemMessage = new SystemMessage(`
      <ROLE>
      You are a precise document analyst.
      </ROLE>

      <TASK>
      Compare Documents A and B. Each has a metadata header — use it to guide your analysis.
      Return ONLY raw JSON. No text, no markdown, no code blocks.
      </TASK>

      <OUTPUT_FORMAT>
      {
        "synthesis": "string",
        "similarityPercentage": number (0-100),
        "similarities": ["..."],
        "differences": ["..."],
        "uniqueToA": ["..."],
        "uniqueToB": ["..."]
      }
      </OUTPUT_FORMAT>

      <LANGUAGE>
      Match the documents' language for all JSON string values.
      </LANGUAGE>

      <REMINDER>
      RAW JSON ONLY. No extra text.
      </REMINDER>
    `)

    // ==========================================
    // ATTEMPT 1: GPT-4o Primary
    // ==========================================
    try {
      console.log(`[DeepThinker] Attempt 1: Performing Premier-Tier Comparison with GPT-4o...`)

      const primaryChain = this.primaryLlm.pipe(parser)
      const primaryResult = await primaryChain.invoke([tier1SystemMessage, humanMessage])

      return ComparisonSchema.parse(primaryResult)
    } catch (primaryError) {
      console.warn(`[DeepThinker] ⚠️ GPT-4o Model failed or timed out. Triggering 70B Fallback...`)
      console.error(
        `[DeepThinker Error Details]:`,
        primaryError instanceof Error ? primaryError.message : 'Unknown Error'
      )

      // ==========================================
      // ATTEMPT 2: The 70B Fallback
      // ==========================================
      try {
        console.log(`[DeepThinker] Attempt 2: High-Reasoning Comparison with 70B model...`)

        const fallbackChain = this.fallbackLlm.pipe(parser)
        const fallbackResult = await fallbackChain.invoke([tier2SystemMessage, humanMessage])

        return {
          ...ComparisonSchema.parse(fallbackResult),
          _warning:
            'Our primary AI engine was busy. Switched to backup — results may be slightly less detailed.'
        }
      } catch (fallbackError) {
        console.warn(`[DeepThinker] ⚠️ 70B model also failed. Triggering 8B last resort...`)
        console.error(
          `[DeepThinker Error Details]:`,
          fallbackError instanceof Error ? fallbackError.message : 'Unknown Error'
        )

        // ==========================================
        // ATTEMPT 3: 8B Fast Student Last Resort
        // ==========================================
        try {
          console.log(`[DeepThinker] Attempt 3: Last resort — 8B model...`)

          // ⏱️ 30s deadline: 8B is the final safety net, given a
          // slightly longer window to execute basic comparison.
          const lastResortChain = this.lastResortLlm.withConfig({ timeout: 30_000 }).pipe(parser)
          const lastResortResult = await lastResortChain.invoke([
            tier2SystemMessage,
            humanMessage
          ])

          return {
            ...ComparisonSchema.parse(lastResortResult),
            _warning:
              'Both primary AI engines were busy. Results were generated by the last-resort engine and may be less detailed.'
          }
        } catch (lastResortError) {
          console.error(`[DeepThinker] 🚨 FATAL: All three models (GPT-4o, 70B, 8B) failed.`)
          throw new Error(
            'Our AI engines are currently experiencing high traffic. Please try comparing these documents again in a moment.'
          )
        }
      }
    }
  }
}

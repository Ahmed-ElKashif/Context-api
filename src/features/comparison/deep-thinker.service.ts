import { ChatGroq } from '@langchain/groq'
import { ChatOpenAI } from '@langchain/openai'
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
      'A 2-3 sentence overarching summary of how the documents compare, highlighting the most critical shifts or themes.'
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
// 80k default (40k each = 80k combined ≈ 20k tokens — safe across all three models).
const MAX_COMPARISON_CHARS_PER_DOC = 40_000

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
    // Each document gets MAX_COMPARISON_CHARS_PER_DOC (40k chars) so that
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
      ═══ ROLE ═══
      You are an expert document analyst specializing in comparative data extraction.

      ═══ CONTEXT ═══
      Each document includes a PRE-ANALYZED metadata header with its summary, tags, and cognitive load from a prior AI analysis.
      Use this metadata to understand the big picture quickly, then focus your detailed analysis on the raw text.

      ═══ TASK ═══
      Analyze Documents A and B. Identify similarities, differences, and unique attributes.

      ═══ OUTPUT FORMAT ═══
      Return ONLY a raw JSON object. No introductory text. No markdown. No code fences.
      {
        "synthesis": "2-3 sentence summary of the biggest shift between the documents",
        "similarityPercentage": number (0-100),
        "similarities": ["..."],
        "differences": ["..."],
        "uniqueToA": ["..."],
        "uniqueToB": ["..."]
      }

      ═══ LANGUAGE ═══
      Detect the primary language of both documents. Write ALL JSON string values in that same language.

      ═══ REMINDER ═══
      RAW JSON ONLY. No markdown. No code fences. No explanation. Match documents' language.
    `)

    const tier2SystemMessage = new SystemMessage(`
      ═══ ROLE ═══
      You are a precise document analyst.

      ═══ TASK ═══
      Compare Documents A and B. Each has a metadata header — use it to guide your analysis.
      Return ONLY raw JSON. No text, no markdown, no code blocks.

      ═══ OUTPUT ═══
      {
        "synthesis": "string",
        "similarityPercentage": number (0-100),
        "similarities": ["..."],
        "differences": ["..."],
        "uniqueToA": ["..."],
        "uniqueToB": ["..."]
      }

      ═══ LANGUAGE ═══
      Match the documents' language for all JSON string values.

      ═══ REMINDER ═══
      RAW JSON ONLY. No extra text.
    `)

    // ==========================================
    // ATTEMPT 1: The 70B Professor
    // ==========================================
    try {
      console.log(`[DeepThinker] Attempt 1: Performing High-Reasoning Comparison with 70B...`)

      const primaryChain = this.primaryLlm.pipe(parser)
      const primaryResult = await primaryChain.invoke([tier1SystemMessage, humanMessage])

      return ComparisonSchema.parse(primaryResult)
    } catch (primaryError) {
      console.warn(`[DeepThinker] ⚠️ 70B Model failed or timed out. Triggering 8B Fallback...`)
      console.error(
        `[DeepThinker Error Details]:`,
        primaryError instanceof Error ? primaryError.message : 'Unknown Error'
      )

      // ==========================================
      // ATTEMPT 2: The 8B Fallback
      // ==========================================
      try {
        console.log(`[DeepThinker] Attempt 2: Fast-comparing with 8B model...`)

        const fallbackChain = this.fallbackLlm.pipe(parser)
        const fallbackResult = await fallbackChain.invoke([tier2SystemMessage, humanMessage])

        return {
          ...ComparisonSchema.parse(fallbackResult),
          _warning:
            'Our primary AI engine was busy. Switched to backup — results may be slightly less detailed.'
        }
      } catch (fallbackError) {
        console.warn(`[DeepThinker] ⚠️ 8B model also failed. Triggering GPT-4o-mini last resort...`)
        console.error(
          `[DeepThinker Error Details]:`,
          fallbackError instanceof Error ? fallbackError.message : 'Unknown Error'
        )

        // ==========================================
        // ATTEMPT 3: GPT-4o-mini Last Resort
        // ==========================================
        try {
          console.log(`[DeepThinker] Attempt 3: Last resort — GPT-4o-mini...`)

          // ⏱️ 30s deadline: GPT-4o-mini is the final safety net, given a
          // slightly longer window as it is the most reliable option.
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
          console.error(`[DeepThinker] 🚨 FATAL: All three models (70B, 8B, GPT-4o-mini) failed.`)
          throw new Error(
            'Our AI engines are currently experiencing high traffic. Please try comparing these documents again in a moment.'
          )
        }
      }
    }
  }
}

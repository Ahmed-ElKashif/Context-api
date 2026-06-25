import { DocumentModel } from '../../documents/document.model'
import { AppError } from '../../../core/errors/AppError'
import { ModelRegistry } from '../../../config/models.registry'
import { detectDocumentLanguage } from '../../../core/utils/language-detector'

/**
 * Helper: compute Jaccard similarity between two tag arrays.
 */
function jaccardSimilarity(tagsA: string[] = [], tagsB: string[] = []): number {
  if (!tagsA.length && !tagsB.length) return 0
  const setA = new Set(tagsA.map(t => t.toLowerCase().trim()))
  const setB = new Set(tagsB.map(t => t.toLowerCase().trim()))
  const intersection = new Set([...setA].filter(x => setB.has(x)))
  const union = new Set([...setA, ...setB])
  return intersection.size / union.size
}

/**
 * @description Owns the business logic layer for bulk document synthesis.
 *
 * This service is distinct from `SynthesizerAgent` (which is the raw LangChain
 * agent wrapper). This layer handles:
 *  - Fetching and validating the selected documents from the DB
 *  - Formatting the lightweight metadata payload for the agent
 *  - Short-circuiting single-document requests (no LLM call needed)
 *  - Relevance filtering based on tags
 *
 * The actual LLM call is delegated to `SynthesizerAgent.generateBulkSummary()`.
 */
export class SynthesisService {
  /**
   * Generates a combined summary for the given set of documents.
   * Requires all selected documents to be fully analyzed (aiStatus === 'Analyzed').
   * If only one document is selected, returns its existing summary directly.
   *
   * @param documentIds - Array of document IDs to synthesize.
   * @param userId      - The authenticated user's ID (used to scope the DB query).
   * @returns           The generated bulk summary string.
   */
  static async synthesizeDocuments(documentIds: string[], userId: string): Promise<string> {
    // 1. Fetch documents, scoped strictly to the requesting user
    const documents = await DocumentModel.find({
      _id: { $in: documentIds },
      user: userId
    })

    if (!documents || documents.length === 0) {
      throw new Error('No valid documents found for synthesis.')
    }

    // Guard: all documents must be fully analyzed
    const failedDocs = documents.filter((doc) => doc.aiStatus === 'Failed')
    if (failedDocs.length > 0) {
      throw new AppError(
        'One or more selected documents failed analysis. Please re-analyze them before synthesizing.',
        400
      )
    }

    const unanalyzedDocs = documents.filter((doc) => doc.aiStatus !== 'Analyzed')
    if (unanalyzedDocs.length > 0) {
      throw new AppError(
        'Please wait until the Neural Cortex finishes analyzing all selected documents before synthesizing.',
        400
      )
    }

    // Short-circuit: a single document already has a summary — no LLM call needed
    if (documents.length === 1) {
      return documents[0].summary || 'No summary available for this document.'
    }

    // --- Relevance Guard ---
    let docsToSynthesize = documents
    let warningMsg = ''

    if (documents.length > 1) {
      const similarities = new Map<string, number>()
      for (const doc of documents) {
        let totalSim = 0
        for (const otherDoc of documents) {
          if (doc._id.toString() !== otherDoc._id.toString()) {
            totalSim += jaccardSimilarity(doc.tags, otherDoc.tags)
          }
        }
        similarities.set(doc._id.toString(), totalSim / (documents.length - 1))
      }

      const avgSimilarity = Array.from(similarities.values()).reduce((a, b) => a + b, 0) / documents.length

      // Thresholds for relevance
      const RELEVANCE_THRESHOLD = 0.08
      const OUTLIER_THRESHOLD = 0.02

      if (avgSimilarity < RELEVANCE_THRESHOLD) {
        throw new AppError(
          'The selected documents appear to be unrelated. Please select documents that share a common topic or domain.',
          400
        )
      }

      // Filter outliers
      docsToSynthesize = documents.filter(doc => (similarities.get(doc._id.toString()) || 0) >= OUTLIER_THRESHOLD)

      if (docsToSynthesize.length < documents.length) {
        warningMsg = `(Excluded ${documents.length - docsToSynthesize.length} outlier document(s) from synthesis.)\n\n`
      }

      if (docsToSynthesize.length === 1) {
        return warningMsg + (docsToSynthesize[0].summary || 'No summary available for this document.')
      }
    }

    // 2. Format the lightweight metadata payload (zero raw text — highly token-efficient).
    //
    // Safety caps:
    //  - PER_SUMMARY_CAP (1,500 chars): truncates individual AI-generated summaries
    //    so one unusually verbose summary can't dominate the payload.
    //  - PAYLOAD_CAP (60,000 chars): absolute ceiling on the total string so
    //    synthesizing a very large batch of documents never overflows the model.
    const PER_SUMMARY_CAP = 1_500
    const PAYLOAD_CAP = 60_000

    const formattedData = docsToSynthesize
      .map((doc, index) => {
        const summary = doc.summary || 'No summary available.'
        const safeSummary =
          summary.length > PER_SUMMARY_CAP
            ? summary.substring(0, PER_SUMMARY_CAP) + '... [truncated]'
            : summary

        return `
      Document ${index + 1}:
      Title: ${doc.title || 'Unknown'}
      Category/Type: ${doc.contentType || doc.fileType}
      Cognitive Load: ${doc.cognitiveLoad || 'Medium'} (${doc.cognitiveScore || 5}/10)
      Tags: ${doc.tags?.join(', ')}
      Orchestrator Summary: ${safeSummary}
      ---`
      })
      .join('\n')

    // Final safety ceiling — log a warning and truncate if the total payload is still too large
    const safePayload =
      formattedData.length > PAYLOAD_CAP
        ? formattedData.substring(0, PAYLOAD_CAP) +
          '\n\n[... additional documents omitted due to payload size ...]'
        : formattedData

    if (formattedData.length > PAYLOAD_CAP) {
      console.warn(
        `[Synthesizer] Payload exceeded cap (${formattedData.length.toLocaleString()} / ${PAYLOAD_CAP.toLocaleString()} chars). Truncated before sending.`
      )
    }

    // 3. Detect dominant language across all summaries
    const combinedSummaries = docsToSynthesize.map(doc => doc.summary || '').join('\n')
    const detectedLanguage = detectDocumentLanguage(combinedSummaries)

    // 4. Delegate to the LangChain Synthesizer Agent
    console.log(
      `[Synthesizer] Synthesizing ${docsToSynthesize.length} documents (payload: ${safePayload.length.toLocaleString()} chars, language: ${detectedLanguage})...`
    )
    const result = await ModelRegistry.synthesizerAgent.generateBulkSummary(safePayload, detectedLanguage)
    return warningMsg + result
  }
}

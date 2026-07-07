import mongoose from 'mongoose'
import { DocumentModel } from '../../documents/document.model'
import { Document as LangDocument } from '@langchain/core/documents'
import { EmbeddingService } from './vector.service'
import { ModelRegistry } from '../../../config/models.registry'

/**
 * @description Owns global semantic vector search across a user's document library.
 *
 * Strategy:
 *  - Over-fetches 15 chunks from Atlas Vector Search to ensure a diverse pool.
 *  - Deduplicates by documentId, keeping only the highest-scoring chunk per document.
 *  - Hydrates the top 5 unique results with document metadata for the frontend.
 *
 * Security: The `preFilter` on `userId` strictly isolates every query to the
 * requesting user's vector space — cross-user data leakage is impossible.
 */
export class SearchService {
  /**
   * Performs a global semantic search across all documents owned by the user.
   *
   * @param userId - The authenticated user's ID (used as a strict vector space filter).
   * @param query  - The natural language search string.
   * @returns      An array of up to 5 unique, hydrated search results.
   */
  static async semanticSearch(userId: string, query: string) {
    console.log(`[Global Search] Scanning vector space for user ${userId}...`)

    // Force all search queries to be completely case-insensitive
    const normalizedQuery = query.toLowerCase()

    // 1. Over-fetch: k*10 inside hybridSearch ensures a rich pool for the reranker
    const rawResults = await ModelRegistry.embeddingService.hybridSearch(normalizedQuery, userId, 15)

    if (rawResults.length === 0) return []

    // 2. Deduplicate: keep only the highest-scoring chunk per document.
    //    Results are already sorted by RRF score descending, so first occurrence wins.
    const uniqueResults: LangDocument[] = []
    const seenDocIds = new Set<string>()

    for (const chunk of rawResults) {
      const docId = chunk.metadata.documentId.toString()
      if (!seenDocIds.has(docId)) {
        seenDocIds.add(docId)
        uniqueResults.push(chunk)
      }
      if (uniqueResults.length >= 15) break
    }

    // 3. Hydrate with document metadata from the main collection
    const uniqueDocIds = [...seenDocIds]

    const actualDocuments = await DocumentModel.find({
      _id: { $in: uniqueDocIds }
    }).select('title fileType cloudinaryUrl')

    const docLookup = actualDocuments.reduce(
      (acc, doc) => {
        acc[doc._id.toString()] = doc
        return acc
      },
      {} as Record<string, any>
    )

    // 4. Build title & type maps for the smart reranker
    const titleMap = new Map<string, string>()
    const typeMap  = new Map<string, string>()
    for (const doc of actualDocuments) {
      const id = doc._id.toString()
      titleMap.set(id, doc.title    || '')
      typeMap.set(id,  doc.fileType || '')
    }

    // 5. Dynamic Query Routing (The "Notion" Approach)
    const wordCount = normalizedQuery.trim().split(/\s+/).length;
    const isKeywordSearch = wordCount <= 3;

    let reRanked: LangDocument[];

    if (isKeywordSearch) {
      // Bypass reranker completely for short queries to guarantee exact keyword matches
      reRanked = uniqueResults.slice(0, 5);
    } else {
      // Use Cohere to re-order the array for complex semantic questions
      reRanked = await ModelRegistry.embeddingService.reRankChunks(
        normalizedQuery,
        uniqueResults,
        5,
        titleMap,
        typeMap
      );
    }

    // 6. Compute Meaningful Confidence Scores
    // Keyword path: min-max normalize RRF scores within the result set
    // Reranked path: use Cohere's calibrated relevanceScore directly
    const rrfScores = reRanked.map(c => c.metadata.score || 0)
    const maxRrf = Math.max(...rrfScores)
    const minRrf = Math.min(...rrfScores)
    const rrfRange = maxRrf - minRrf

    return reRanked.map((chunk) => {
      const docId     = chunk.metadata.documentId.toString()
      const parentDoc = docLookup[docId]

      let confidenceScore: number

      if (!isKeywordSearch && chunk.metadata.relevanceScore != null) {
        // ── Reranked path: Cohere relevanceScore is a calibrated 0–1 probability ──
        confidenceScore = Math.round(chunk.metadata.relevanceScore * 100)
      } else {
        // ── Keyword path: Min-max normalized RRF + title-match boost ──
        const rawScore = chunk.metadata.score || 0
        const normalized = rrfRange > 0 ? (rawScore - minRrf) / rrfRange : 1

        // Title-match boost: if the query is a substring of the document title
        const docTitle = titleMap.get(docId)?.toLowerCase() || ''
        const isTitleMatch = normalizedQuery.trim().length > 0
          && docTitle.includes(normalizedQuery.trim())

        if (isTitleMatch) {
          // Exact title matches get a 95–99 score floor
          confidenceScore = Math.round(95 + normalized * 4)
        } else {
          // Non-title matches spread across 40–90 based on relative RRF position
          confidenceScore = Math.round(40 + normalized * 50)
        }
      }

      // Clamp to logical boundaries
      confidenceScore = Math.max(1, Math.min(99, confidenceScore))

      return {
        text: chunk.pageContent,
        confidenceScore,
        documentId: docId,
        documentTitle: parentDoc?.title      || 'Unknown Document',
        documentType:  parentDoc?.fileType   || 'Unknown',
        documentUrl:   parentDoc?.cloudinaryUrl || null,
        chunkIndex:    chunk.metadata.chunkIndex
      }
    })
  }

}

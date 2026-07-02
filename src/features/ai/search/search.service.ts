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
    const wordCount = normalizedQuery.trim().split(/\\s+/).length;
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

    // 6. Decouple Sorting from Display Score
    // We take the top pure RRF scores and sort them descending to map them to the final array.
    // Max RRF score is ~1/60 (0.0166). Multiplying by 6000 gives us a nice 99% scale.
    const topRrfScores = uniqueResults
      .slice(0, 5)
      .map(c => c.metadata.score || 0)
      .sort((a, b) => b - a);

    return reRanked.map((chunk, index) => {
      const docId     = chunk.metadata.documentId.toString()
      const parentDoc = docLookup[docId]
      
      const rawRrfScore = topRrfScores[index] || 0;
      let confidenceScore = Math.ceil(rawRrfScore * 6000);
      
      // Clamp to logical boundaries
      if (confidenceScore > 99) confidenceScore = 99;
      if (confidenceScore < 1) confidenceScore = 1;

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

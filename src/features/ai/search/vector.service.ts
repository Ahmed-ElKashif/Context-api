import mongoose from 'mongoose'
import { Embeddings } from '@langchain/core/embeddings'
import { MongoDBAtlasVectorSearch } from '@langchain/mongodb'
import { RecursiveCharacterTextSplitter } from '@langchain/textsplitters'
import { Document } from '@langchain/core/documents'
import { CohereClient } from 'cohere-ai'
import { ChunkModel } from '../../documents/chunk.model'


/**
 * @description Dedicated service for managing the LangChain MongoDB Vector Store.
 * Isolates all embedding generation, chunking, and database connections.
 */
export class EmbeddingService {
  constructor(
    private readonly embeddings: Embeddings,
    private readonly cohere: CohereClient
  ) {}

  /**
   * Helper to extract the pure Native MongoDB Driver collection from Mongoose.
   * LangChain requires the native driver, not the Mongoose wrapper.
   */
  private getNativeCollection() {
    const client = mongoose.connection.getClient()
    const db = client.db()
    return db.collection(ChunkModel.collection.collectionName)
  }

  /**
   * Initializes and returns the LangChain VectorStore instance connected to our MongoDB cluster.
   * Used strictly for RAG retrieval.
   */
  public getVectorStore(): MongoDBAtlasVectorSearch {
    const collection = this.getNativeCollection()

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    return new MongoDBAtlasVectorSearch(this.embeddings, {
      collection: collection as any,
      indexName: 'vector_index',
      textKey: 'text',
      embeddingKey: 'embedding'
    })
  }

  public getEmbeddingsModel(): Embeddings {
    return this.embeddings
  }

  /**
   * Performs Advanced RAG Hybrid Search using Reciprocal Rank Fusion (RRF).
   * Combines exact text match (MongoDB $search) with semantic match (Vector Search).
   */
  public async hybridSearch(
    query: string,
    userId: string,
    k: number = 5,
    documentIds?: string[]
  ): Promise<Document[]> {
    const vectorStore = this.getVectorStore()
    const collection = this.getNativeCollection()

    // Base filter
    const filter: any = { userId: new mongoose.Types.ObjectId(userId) }
    if (documentIds && documentIds.length > 0) {
      filter.documentId = { $in: documentIds.map(id => new mongoose.Types.ObjectId(id)) }
    }

    // 1. Parallel Execution
    const vectorPromise = vectorStore.similaritySearch(query, k * 2, filter)
    
    const textPromise = collection.aggregate([
      {
        $search: {
          index: 'keyword_index',
          text: {
            query: query,
            path: 'text'
          }
        }
      },
      { $match: filter },
      { $limit: k * 2 }
    ]).toArray()

    const [vectorResults, textResults] = await Promise.all([vectorPromise, textPromise])

    // 2. Reciprocal Rank Fusion (RRF)
    // Formula: score = 1 / (rank + 60)
    const rrfScoreMap = new Map<string, { item: Document, score: number }>()

    // Score Vector Results
    vectorResults.forEach((doc, rank) => {
      const id = doc.metadata._id?.toString() || `${doc.metadata.documentId}_${doc.metadata.chunkIndex}`
      const score = 1 / (rank + 60)
      rrfScoreMap.set(id, { item: doc, score })
    })

    // Score Keyword Results
    textResults.forEach((rawDoc, rank) => {
      const id = rawDoc._id.toString() || `${rawDoc.documentId}_${rawDoc.chunkIndex}`
      const score = 1 / (rank + 60)

      if (rrfScoreMap.has(id)) {
        rrfScoreMap.get(id)!.score += score
      } else {
        // Convert Raw Mongo to LangChain Document
        const doc = new Document({
          pageContent: rawDoc.text,
          metadata: {
            _id: rawDoc._id,
            documentId: rawDoc.documentId,
            userId: rawDoc.userId,
            chunkIndex: rawDoc.chunkIndex
          }
        })
        rrfScoreMap.set(id, { item: doc, score })
      }
    })

    // 3. Sort by fused score and top K
    const fusedResults = Array.from(rrfScoreMap.values())
      .sort((a, b) => b.score - a.score)
      .slice(0, k)
      .map(entry => {
        // Inject the RRF score so downstream services can access it
        entry.item.metadata.score = entry.score
        return entry.item
      })

    return fusedResults
  }

  /**
   * Enterprise RAG Enhancement: Re-ranks over-fetched chunks using Cohere Rerank 3.5.
   * This drastically improves accuracy by filtering out chunks that share keywords but lack semantic relevance.
   */
  public async reRankChunks(query: string, chunks: Document[], topK: number = 5): Promise<Document[]> {
    if (!chunks || chunks.length === 0) return []
    if (chunks.length <= topK) return chunks // No need to rank if we have fewer chunks than topK

    const documents = chunks.map(c => c.pageContent)

    try {
      const response = await this.cohere.rerank({
        model: 'rerank-v3.5',
        query: query,
        documents: documents,
        topN: topK,
      })

      if (!response.results || response.results.length === 0) {
        return chunks.slice(0, topK)
      }

      // Map valid indices back to chunks
      const reRankedChunks = response.results
        .filter(r => r.index >= 0 && r.index < chunks.length)
        .map(r => chunks[r.index])
      
      return reRankedChunks.length > 0 ? reRankedChunks : chunks.slice(0, topK)
    } catch (err) {
      console.warn('[EmbeddingService] Re-ranking failed, falling back to original hybrid search order.', err)
      return chunks.slice(0, topK)
    }
  }

  /**
   * Slices raw text into semantic chunks and handles the bulk embedding
   * and insertion into MongoDB directly through LangChain.
   */
  public async upsert(rawText: string, documentId: string, userId: string): Promise<void> {
    // 🛠️ THE FIX: Delete any existing chunks for this document before inserting new ones
    // This prevents re-analysis from creating duplicate chunks in the vector store.
    await this.deleteDocumentChunks(documentId, userId)

    const splitter = new RecursiveCharacterTextSplitter({
      chunkSize: 512,
      chunkOverlap: 50,
      separators: ['\n\n', '\n', '.', '!', '?']
    })

    const chunks = await splitter.createDocuments([rawText])

    const mappedChunks = chunks.map((chunk, index) => {
      chunk.metadata = {
        documentId: new mongoose.Types.ObjectId(documentId),
        userId: new mongoose.Types.ObjectId(userId),
        chunkIndex: index
      }
      return chunk
    })

    const collection = this.getNativeCollection()

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    await MongoDBAtlasVectorSearch.fromDocuments(mappedChunks, this.embeddings, {
      collection: collection as any,
      indexName: 'vector_index',
      textKey: 'text',
      embeddingKey: 'embedding'
    })
  }

  /**
   * Deletes all semantic chunks associated with a specific document ID or array of document IDs.
   * Ensures no ghost chunks remain in Vector Search when documents or folders are deleted.
   */
  public async deleteDocumentChunks(documentIds: string | string[], userId: string): Promise<void> {
    const ids = Array.isArray(documentIds) ? documentIds : [documentIds]
    const objectIds = ids.map(id => new mongoose.Types.ObjectId(id))

    const result = await ChunkModel.deleteMany({
      documentId: { $in: objectIds },
      userId: new mongoose.Types.ObjectId(userId)
    })
    console.log(`[VectorStore] Purged ${result.deletedCount} ghost chunks for deleted documents.`)
  }
}

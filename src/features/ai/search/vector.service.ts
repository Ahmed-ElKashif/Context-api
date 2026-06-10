import mongoose from 'mongoose'
import { OpenAIEmbeddings } from '@langchain/openai'
import { MongoDBAtlasVectorSearch } from '@langchain/mongodb'
import { RecursiveCharacterTextSplitter } from '@langchain/textsplitters'
import { Document } from '@langchain/core/documents'
import { Runnable } from '@langchain/core/runnables'
import { SystemMessage, HumanMessage } from '@langchain/core/messages'
import { ChunkModel } from '../../documents/chunk.model'


/**
 * @description Dedicated service for managing the LangChain MongoDB Vector Store.
 * Isolates all embedding generation, chunking, and database connections.
 */
export class EmbeddingService {
  constructor(
    private readonly embeddings: OpenAIEmbeddings,
    private readonly reRankModel: Runnable<any, any>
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

  public getEmbeddingsModel(): OpenAIEmbeddings {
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
   * Enterprise RAG Enhancement: Re-ranks over-fetched chunks using a zero-shot LLM prompt.
   * This drastically improves accuracy by filtering out chunks that share keywords but lack semantic relevance.
   */
  public async reRankChunks(query: string, chunks: Document[], topK: number = 5): Promise<Document[]> {
    if (!chunks || chunks.length === 0) return []
    if (chunks.length <= topK) return chunks // No need to rank if we have fewer chunks than topK

    const llm = this.reRankModel

    const formattedChunks = chunks.map((c, i) => `[CHUNK ${i}]\n${c.pageContent}\n`).join('\n')

    const systemPrompt = new SystemMessage(`
      You are a strict relevance filter for an enterprise search system.
      Your goal is to evaluate the provided chunks of text and select the indices of the MOST relevant chunks to answer the user's query.
      
      RULES:
      1. Output ONLY a raw JSON array of integers representing the relevant chunk indices. Example: [0, 2, 4]
      2. Limit your selection to at most ${topK} chunks.
      3. If no chunks are relevant, output an empty array: []
      4. Do NOT wrap your output in markdown code fences. Do NOT include any explanation or other text whatsoever.
    `)


    const userPrompt = new HumanMessage(`
      USER QUERY: ${query}
      
      AVAILABLE CHUNKS:
      ${formattedChunks}
    `)

    try {
      const response = await llm.withConfig({ timeout: 15_000 }).invoke([systemPrompt, userPrompt])
      let text = (response.content as string).trim()

      // Strip markdown code fences if the LLM wrapped the JSON (e.g. ```json\n[]\n```)
      const fenceMatch = text.match(/```(?:json)?\s*([\s\S]*?)```/)
      if (fenceMatch) {
        text = fenceMatch[1].trim()
      }

      // Attempt to parse JSON array from text
      const parsedIndices = JSON.parse(text) as number[]
      if (!Array.isArray(parsedIndices)) throw new Error('LLM did not return an array')
      
      // Map valid indices back to chunks
      const reRankedChunks = parsedIndices
        .filter(i => i >= 0 && i < chunks.length)
        .slice(0, topK)
        .map(i => chunks[i])
      
      // Fallback: If LLM filtered out everything, we still want to provide *something* to the user,
      // so we fallback to the topK of the original hybrid search
      return reRankedChunks.length > 0 ? reRankedChunks : chunks.slice(0, topK)
    } catch (err) {
      console.warn('[EmbeddingService] Re-ranking failed or parsing failed, falling back to original hybrid search order.', err)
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

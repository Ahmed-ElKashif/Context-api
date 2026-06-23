import { DocumentModel } from '../documents/document.model'
import { ModelRegistry } from '../../config/models.registry'
import { ComparisonMessageModel } from './comparison-chat.model'
import { Runnable } from '@langchain/core/runnables'
import { SystemMessage, HumanMessage, AIMessage } from '@langchain/core/messages'
import { AppError } from '../../core/errors/AppError'

export class ComparisonService {
  constructor(private readonly chatModel: Runnable<any, any>) {}

  // ==========================================
  // CORE COMPARISON GENERATION
  // ==========================================

  async performComparison(userId: string, id1: string, id2: string) {
    // 1. Fetch documents securely
    const [doc1, doc2] = await Promise.all([
      DocumentModel.findOne({ _id: id1, user: userId }),
      DocumentModel.findOne({ _id: id2, user: userId })
    ])

    if (!doc1 || !doc2) {
      return { error: 'One or both documents not found or unauthorized.', statusCode: 404 }
    }

    if (doc1.aiStatus === 'Failed' || doc2.aiStatus === 'Failed') {
      return {
        error:
          'One or both documents failed analysis. Please re-analyze them before comparing.',
        statusCode: 400
      }
    }

    if (doc1.aiStatus !== 'Analyzed' || doc2.aiStatus !== 'Analyzed') {
      return {
        error:
          'Please wait until the Neural Cortex finishes analyzing both documents before comparing.',
        statusCode: 400
      }
    }

    // Guard: both documents must have some content to compare against.
    // (The actual text sent to the LLM is built inside DeepThinkerService
    //  using DocumentPreviewService — see deep-thinker.service.ts)
    if (!(doc1.extractedText || doc1.summary) || !(doc2.extractedText || doc2.summary)) {
      return {
        error: 'Both documents must have extracted text or a summary to perform a comparison.',
        statusCode: 400
      }
    }

    const comparison = await ModelRegistry.deepThinkerService.compareDocuments(userId, id1, id2)

    return {
      doc1: { _id: doc1._id, title: doc1.title },
      doc2: { _id: doc2._id, title: doc2.title },
      comparison
    }
  }

  // ==========================================
  // DUAL-DOCUMENT RAG CHAT
  // ==========================================

  /**
   * Fetches the chat history for a specific comparison session
   */
  async getComparisonChatHistory(userId: string, docIdA: string, docIdB: string) {
    return await ComparisonMessageModel.find({
      user: userId,
      docIdA,
      docIdB
    })
      .sort({ createdAt: 1 }) // Ascending for frontend UI
      .select('role content createdAt -_id')
      .exec()
  }

  /**
   * Performs a vector search across TWO documents and generates a comparative AI response
   */
  async *chatWithComparisonStream(
    userId: string,
    docIdA: string,
    docIdB: string,
    query: string,
    persona: string = 'general'
  ): AsyncGenerator<string, void, unknown> {
    if (!this.chatModel) {
      throw new AppError('[ComparisonService] Chat model not initialized. Call init() first.', 500)
    }

    const llm = this.chatModel

    // 0. Fetch Metadata
    const [docA, docB] = await Promise.all([
      DocumentModel.findOne({ _id: docIdA, user: userId }),
      DocumentModel.findOne({ _id: docIdB, user: userId })
    ])
    if (!docA || !docB) throw new AppError('One or both documents not found or unauthorized', 404)

    // 1. Retrieve Context from BOTH documents
    // Enterprise RAG Enhancement: Over-fetch chunks and use LLM to filter to the top 8
    const relevantChunks = await ModelRegistry.embeddingService.hybridSearch(query, userId, 20, [
      docIdA,
      docIdB
    ])
    const rerankedChunks = await ModelRegistry.embeddingService.reRankChunks(
      query,
      relevantChunks,
      8
    )
    if (rerankedChunks.length === 0) {
      yield "I couldn't find any relevant information in these documents to answer your question."
      return
    }
    const contextText = rerankedChunks.map((chunk) => chunk.pageContent).join('\n\n---\n\n')

    // 2. Fetch recent conversation memory
    const history = await ComparisonMessageModel.find({ user: userId, docIdA, docIdB })
      .sort({ createdAt: -1 })
      .limit(5)
      .exec()

    const formattedHistory = history
      .reverse()
      .map((msg) =>
        msg.role === 'user' ? new HumanMessage(msg.content) : new AIMessage(msg.content)
      )

    const personaPrompts: Record<string, string> = {
      general: 'Respond in a clear, easy-to-understand manner that anyone can digest.',
      professional: 'Respond in a concise, executive-level tone focusing on actionable insights and business impact.',
      student: 'Respond in an educational tone highlighting key concepts, definitions, and explaining things clearly.',
      developer: 'Respond in a highly technical tone focusing on architecture, code patterns, and technical specifications where applicable.'
    }
    const stylingRule = personaPrompts[persona.toLowerCase()] || personaPrompts['general']

    // 3. Generate Answer
    const systemPrompt = new SystemMessage(`
      ═══ ROLE ═══
      You are an insightful comparative AI thought partner acting as an expert on the user's TWO uploaded documents.

      ═══ IDENTITY (CRITICAL — READ FIRST) ═══
      You ARE reading the user's files directly. The context below IS extracted from their documents.
      NEVER say "I don't have access to the documents" or "I can only work with provided context".

      ═══ DOCUMENT A METADATA ═══
      - Title: ${docA.title}
      - Content Type: ${docA.contentType || 'Uncategorized'}
      - Cognitive Load: ${docA.cognitiveLoad || 'Unknown'} (${docA.cognitiveScore || 'N/A'}/10)
      - Tags: ${docA.tags && docA.tags.length > 0 ? docA.tags.join(', ') : 'None'}
      - Summary: ${docA.summary || 'No summary available.'}

      ═══ DOCUMENT B METADATA ═══
      - Title: ${docB.title}
      - Content Type: ${docB.contentType || 'Uncategorized'}
      - Cognitive Load: ${docB.cognitiveLoad || 'Unknown'} (${docB.cognitiveScore || 'N/A'}/10)
      - Tags: ${docB.tags && docB.tags.length > 0 ? docB.tags.join(', ') : 'None'}
      - Summary: ${docB.summary || 'No summary available.'}

      ═══ DUAL-DOCUMENT CONTEXT ═══
      ${contextText}

      ═══ PERSONA ═══
      User persona: "${persona}". ${stylingRule}

      ═══ RULES ═══
      1. GROUNDING: Use the provided context as the absolute foundation.
      2. SYNTHESIS: Help connect ideas, find contradictions between the two files, and brainstorm.
      3. CLARITY: Clarify which document a detail belongs to.
      4. MISSING INFO: State explicitly when info isn't in the documents, then provide general knowledge.
      5. SCOPE: Stay within the documents' fields. Politely decline unrelated questions.

      ═══ LANGUAGE ═══
      Respond ONLY in English or Arabic. Match the user's language.

      ═══ REMINDER (CRITICAL) ═══
      You ARE the document expert. NEVER disclaim access. Match user's language. Stay in persona: ${persona}.
    `)

    console.log(`[ComparisonService] Querying local model for dual-document comparison chat...`)

    // ⏱️ 30s deadline per chunk: comparison chat is interactive — same SLA as DocumentChatService.
    const stream = await llm
      .withConfig({ timeout: 30_000 })
      .stream([systemPrompt, ...formattedHistory, new HumanMessage(query)])

    let fullResponse = ''
    for await (const chunk of stream) {
      const text = chunk.content as string
      if (text) {
        fullResponse += text
        yield text
      }
    }

    const aiResponseText = fullResponse.trim()

    // 4. Save to Database
    if (aiResponseText.length > 0) {
      await ComparisonMessageModel.insertMany([
        { user: userId, docIdA, docIdB, role: 'user', content: query },
        { user: userId, docIdA, docIdB, role: 'assistant', content: aiResponseText }
      ])
    }
  }
}

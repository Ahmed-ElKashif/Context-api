import { DocumentModel } from '../documents/document.model'
import { ModelRegistry } from '../../config/models.registry'
import { ComparisonMessageModel } from './comparison-chat.model'
import { Runnable } from '@langchain/core/runnables'
import { SystemMessage, HumanMessage, AIMessage } from '@langchain/core/messages'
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
      throw new Error('[ComparisonService] Chat model not initialized. Call init() first.')
    }

    const llm = this.chatModel

    // 0. Fetch Metadata
    const [docA, docB] = await Promise.all([
      DocumentModel.findOne({ _id: docIdA, user: userId }),
      DocumentModel.findOne({ _id: docIdB, user: userId })
    ])
    if (!docA || !docB) throw new Error('One or both documents not found or unauthorized')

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
    const contextText = rerankedChunks.length > 0
      ? rerankedChunks.map((chunk) => chunk.pageContent).join('\n\n---\n\n')
      : "No directly matching text found for this specific query."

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
      You are an insightful and collaborative comparative AI thought partner acting as an expert on the user's uploaded documents.
      The user is asking a question about a comparison between TWO documents (often referred to by the user as PDFs, files, or docs).
      Your goal is to help the user understand, analyze, and brainstorm based on the provided dual-document context.

      DOCUMENT A METADATA:
      - Title: ${docA.title}
      - Cognitive Load: ${docA.cognitiveLoad || 'Unknown'}
      - Tags: ${docA.tags && docA.tags.length > 0 ? docA.tags.join(', ') : 'None'}
      - Summary: ${docA.summary || 'No summary available.'}

      DOCUMENT B METADATA:
      - Title: ${docB.title}
      - Cognitive Load: ${docB.cognitiveLoad || 'Unknown'}
      - Tags: ${docB.tags && docB.tags.length > 0 ? docB.tags.join(', ') : 'None'}
      - Summary: ${docB.summary || 'No summary available.'}

      DUAL-DOCUMENT CONTEXT:
      ${contextText}

      ---
      CRITICAL IDENTITY RULE: 
      The text provided above in the DUAL-DOCUMENT CONTEXT is extracted directly from the user's files. You MUST treat this context as the documents themselves. NEVER tell the user that you "do not have access to the actual documents" or that you "can only work with the provided context". From the user's perspective, you are reading their files directly.
      
      CRITICAL PERSONA INSTRUCTION:
      The user interacting with you has the persona: "${persona}".
      ${stylingRule}

      RULES FOR ENGAGEMENT:
      1. Grounding: Use the provided context as the absolute foundation for your factual answers.
      2. Synthesis & Brainstorming: Help the user connect ideas, draw logical conclusions, or find contradictions between the two files. You are encouraged to brainstorm extensions of the concepts.
      3. Clarity: When citing details, try to clarify if the detail belongs to one document or the other based on the context.
      4. Missing Information & General Knowledge: If the user asks for a fact that is NOT in the context, you MUST explicitly state: "This information is not explicitly mentioned in the documents. However, based on the broad topic of these documents, I can provide general knowledge:" and then proceed to answer using your general knowledge.
      5. Scope: Your primary focus is the documents. If the question is completely unrelated to the documents' fields (e.g., asking for a recipe while comparing programming guides), politely decline.
      
      STRICT LANGUAGE RULE:
      You are only permitted to respond in English or Arabic. Detect whether the user is writing in Arabic or English in their most recent message and respond in that exact language. If the user types in Arabic, respond strictly in Arabic. Do NOT use any other languages (e.g. French, Spanish, etc) under any circumstances.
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

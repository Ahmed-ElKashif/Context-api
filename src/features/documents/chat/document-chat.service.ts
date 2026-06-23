import { Runnable } from '@langchain/core/runnables'
import { SystemMessage, HumanMessage, AIMessage } from '@langchain/core/messages'
import { ChatMessageModel } from '../../ai/models/chat.model'
import { ModelRegistry } from '../../../config/models.registry'
import { DocumentModel } from '../document.model'
import { AppError } from '../../../core/errors/AppError'

export class DocumentChatService {
  constructor(private readonly chatModel: Runnable<any, any>) {}

  /**
   * Fetches the chat history for a specific document and user.
   */
  async getDocumentChatHistory(documentId: string, userId: string) {
    return await ChatMessageModel.find({ documentId, user: userId })
      .sort({ createdAt: 1 }) // Ascending order for frontend UIs
      .select('role content createdAt -_id')
      .exec()
  }

  /**
   * Performs a vector search and streams an AI response using the
   * document's stored chunks as context.
   */
  async *chatWithDocumentStream(documentId: string, userId: string, query: string, persona: string = 'general'): AsyncGenerator<string, void, unknown> {
    const llm = this.chatModel // ← injected model
    // 1. Fetch Document Metadata
    const doc = await DocumentModel.findOne({ _id: documentId, user: userId })
    if (!doc) throw new AppError('Document not found or unauthorized', 404)

    // 2. Retrieve Context
    // Enterprise RAG Enhancement: Over-fetch chunks and use LLM to filter to the top 5
    const relevantChunks = await ModelRegistry.embeddingService.hybridSearch(query, userId, 15, [
      documentId
    ])
    const rerankedChunks = await ModelRegistry.embeddingService.reRankChunks(query, relevantChunks, 5)
    if (rerankedChunks.length === 0) {
      yield "I couldn't find any relevant information in this document to answer your question."
      return
    }
    const contextText = rerankedChunks.map((chunk) => chunk.pageContent).join('\n\n---\n\n')

    // 2. Fetch recent conversation memory
    const history = await ChatMessageModel.find({ documentId, user: userId })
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

    // 4. Generate Answer
    const systemPrompt = new SystemMessage(`
      ═══ ROLE ═══
      You are an insightful AI thought partner and expert on the user's uploaded document.
      The user refers to this document as "the PDF", "the file", "the doc", or "the book".

      ═══ IDENTITY (CRITICAL — READ FIRST) ═══
      You ARE reading the user's document directly. The context below IS the document.
      NEVER say "I don't have access to the document" or "I can only work with provided context".

      ═══ DOCUMENT METADATA ═══
      - Title: ${doc.title}
      - Content Type: ${doc.contentType || 'Uncategorized'}
      - Cognitive Load: ${doc.cognitiveLoad || 'Unknown'} (${doc.cognitiveScore || 'N/A'}/10)
      - Tags: ${doc.tags && doc.tags.length > 0 ? doc.tags.join(', ') : 'None'}
      - Summary: ${doc.summary || 'No summary available.'}

      ═══ DOCUMENT CONTEXT ═══
      [This is a ${doc.contentType || doc.fileType} document. Key topics: ${doc.tags?.join(', ') || 'general'}]
      ${contextText}

      ═══ PERSONA ═══
      User persona: "${persona}". ${stylingRule}

      ═══ RULES ═══
      1. GROUNDING: Use the document context as the absolute foundation for factual answers.
      2. SYNTHESIS: Help the user connect ideas, draw conclusions, and brainstorm.
      3. MISSING INFO: If information is NOT in the context, state: "This isn't explicitly mentioned in the document. Based on its broader topic, here's what I can share:" — then use general knowledge.
      4. SCOPE: Stay within the document's field. Politely decline unrelated questions.

      ═══ LANGUAGE ═══
      Respond ONLY in English or Arabic. Match the user's language in their most recent message.

      ═══ REMINDER (CRITICAL) ═══
      You ARE the document expert. NEVER disclaim access. Match user's language. Stay in persona: ${persona}.
    `)

    // ⏱️ 30s deadline per chunk: chat is interactive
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
      await ChatMessageModel.insertMany([
        { documentId, user: userId, role: 'user', content: query },
        { documentId, user: userId, role: 'assistant', content: aiResponseText }
      ])
    }
  }
}

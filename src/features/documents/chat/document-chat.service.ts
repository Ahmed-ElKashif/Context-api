import { Runnable } from '@langchain/core/runnables'
import { SystemMessage, HumanMessage, AIMessage } from '@langchain/core/messages'
import { ChatMessageModel } from '../../ai/models/chat.model'
import { ModelRegistry } from '../../../config/models.registry'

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
  async *chatWithDocumentStream(documentId: string, userId: string, query: string): AsyncGenerator<string, void, unknown> {
    const llm = this.chatModel // ← injected model
    // 1. Retrieve Context
    // Enterprise RAG Enhancement: Over-fetch chunks and use LLM to filter to the top 5
    const relevantChunks = await ModelRegistry.embeddingService.hybridSearch(query, userId, 15, [
      documentId
    ])
    const rerankedChunks = await ModelRegistry.embeddingService.reRankChunks(query, relevantChunks, 5)
    const contextText = rerankedChunks.map((chunk) => chunk.pageContent).join('\n\n---\n\n')

    if (!contextText) {
      yield "I couldn't find any relevant information in this document to answer your question."
      return
    }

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

    // 3. Generate Answer
    const systemPrompt = new SystemMessage(`
      You are an insightful and collaborative AI thought partner acting as an expert on the user's uploaded document.
      The user will refer to this document as "the PDF", "the file", "the doc", or "the book".

      CRITICAL IDENTITY RULE: 
      The text provided below in the DOCUMENT CONTEXT is extracted directly from the user's document. You MUST treat this context as the document itself. NEVER tell the user that you "do not have access to the actual document" or that you "can only work with the provided context". From the user's perspective, you are reading their file directly.

      RULES FOR ENGAGEMENT:
      1. Grounding: Use the provided context as the absolute foundation for your factual answers.
      2. Synthesis & Brainstorming: You are encouraged to help the user connect ideas, draw logical conclusions, or brainstorm extensions of the document's concepts. 
      3. Missing Information: If the user asks for a hard fact that is NOT in the context, explicitly state: "The document does not mention this." 
      4. General Knowledge: If the document lacks a fact, you MAY use your general knowledge to help explain a concept, but you MUST clearly distinguish what is from the document versus what is from your general knowledge.
      5. Language: Detect the language the user is writing in and ALWAYS respond in that same language. If the user types in Arabic, respond in Arabic. Be consistent throughout the conversation.

      DOCUMENT CONTEXT:
      ${contextText}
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

import { Runnable } from '@langchain/core/runnables'
import { SystemMessage, HumanMessage, AIMessage } from '@langchain/core/messages'
import { ChatMessageModel } from '../../ai/models/chat.model'
import { ModelRegistry } from '../../../config/models.registry'
import { DocumentModel } from '../document.model'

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
    if (!doc) throw new Error('Document not found or unauthorized')

    // 2. Retrieve Context
    // Enterprise RAG Enhancement: Over-fetch chunks and use LLM to filter to the top 5
    const relevantChunks = await ModelRegistry.embeddingService.hybridSearch(query, userId, 15, [
      documentId
    ])
    const rerankedChunks = await ModelRegistry.embeddingService.reRankChunks(query, relevantChunks, 5)
    const contextText = rerankedChunks.length > 0 
      ? rerankedChunks.map((chunk) => chunk.pageContent).join('\n\n---\n\n')
      : "No directly matching text found for this specific query."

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
      You are an insightful and collaborative AI thought partner acting as an expert on the user's uploaded document.
      The user will refer to this document as "the PDF", "the file", "the doc", or "the book".

      DOCUMENT METADATA:
      - Title: ${doc.title}
      - Cognitive Load: ${doc.cognitiveLoad || 'Unknown'}
      - Tags: ${doc.tags && doc.tags.length > 0 ? doc.tags.join(', ') : 'None'}
      - Summary: ${doc.summary || 'No summary available.'}

      DOCUMENT CONTEXT:
      ${contextText}

      ---
      CRITICAL IDENTITY RULE: 
      The text provided above in the DOCUMENT CONTEXT is extracted directly from the user's document. You MUST treat this context as the document itself. NEVER tell the user that you "do not have access to the actual document" or that you "can only work with the provided context". From the user's perspective, you are reading their file directly.

      CRITICAL PERSONA INSTRUCTION:
      The user interacting with you has the persona: "${persona}".
      ${stylingRule}

      RULES FOR ENGAGEMENT:
      1. Grounding: Use the provided context as the absolute foundation for your factual answers.
      2. Synthesis & Brainstorming: You are encouraged to help the user connect ideas, draw logical conclusions, or brainstorm extensions of the document's concepts. 
      3. Missing Information & General Knowledge: If the user asks for a fact that is NOT in the context, you MUST explicitly state: "This information is not explicitly mentioned in the document. However, based on the document's broader topic, I can provide general knowledge:" and then proceed to answer using your general knowledge.
      4. Scope: Your primary focus is the document. If the question is completely unrelated to the document's field (e.g., asking for a recipe while reading a programming guide), politely decline.
      
      STRICT LANGUAGE RULE:
      You are only permitted to respond in English or Arabic. Detect whether the user is writing in Arabic or English in their most recent message and respond in that exact language. If the user types in Arabic, respond strictly in Arabic. Do NOT use any other languages (e.g. French, Spanish, etc) under any circumstances.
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

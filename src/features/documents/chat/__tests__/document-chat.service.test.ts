import { ModelRegistry } from '../../../../config/models.registry'
import { DocumentChatService } from '../document-chat.service'
import { ChatMessageModel } from '../../../ai/models/chat.model'
import { EmbeddingService } from '../../../ai/search/vector.service'
import { DocumentModel } from '../../document.model'

jest.mock('../../../ai/models/chat.model')
jest.mock('../../../ai/search/vector.service')
jest.mock('../../document.model')

const mockChatModelStream = jest.fn().mockResolvedValue([])
const mockChatModel = { 
  stream: mockChatModelStream,
  withConfig: jest.fn().mockReturnThis()
}

// Mock vector store response
const mockHybridSearch = jest.fn()
ModelRegistry.embeddingService = { 
  getVectorStore: jest.fn(),
  hybridSearch: mockHybridSearch,
  reRankChunks: jest.fn().mockImplementation((query, chunks, topK) => chunks)
} as any
const mockRetrieverInvoke = jest.fn()
const mockAsRetriever = jest.fn().mockReturnValue({ invoke: mockRetrieverInvoke })
;(ModelRegistry.embeddingService.getVectorStore as jest.Mock).mockReturnValue({
  asRetriever: mockAsRetriever
})

const mockChatExec = jest.fn().mockResolvedValue([])
const mockChatLimit = jest.fn().mockReturnValue({ exec: mockChatExec })
const mockChatSort = jest.fn().mockReturnValue({ limit: mockChatLimit })
;(ChatMessageModel.find as jest.Mock).mockReturnValue({ sort: mockChatSort })

describe('DocumentChatService', () => {
  let documentChatService: DocumentChatService
  
  beforeEach(() => {
    jest.clearAllMocks()
    documentChatService = new DocumentChatService(mockChatModel as any)
  })

  describe('chatWithDocumentStream()', () => {
    beforeEach(() => {
      ;(DocumentModel.findOne as jest.Mock).mockResolvedValue({
        title: 'Test Doc',
        contentType: 'PDF',
        summary: 'Test summary',
        tags: ['test']
      })
    })

    it('performs vector search, calls LLM, and saves chat history', async () => {
      mockChatExec.mockResolvedValueOnce([{ role: 'user', content: 'hello' }])
      mockHybridSearch.mockResolvedValueOnce([{ pageContent: 'Document context here.' }])
      mockChatModelStream.mockResolvedValueOnce([{ content: 'AI ' }, { content: 'Answer' }])

      const validDocId = '5f8d04f3b54764421b7156d1'
      const validUserId = '5f8d04f3b54764421b7156d2'
      
      let result = ''
      for await (const chunk of documentChatService.chatWithDocumentStream(validDocId, validUserId, 'What is this?')) {
        result += chunk
      }

      expect(result).toBe('AI Answer')
      expect(mockHybridSearch).toHaveBeenCalledWith('What is this?', validUserId, 15, [validDocId])
      expect(mockChatModel.withConfig).toHaveBeenCalledWith({ timeout: 30000 })
      expect(mockChatModelStream).toHaveBeenCalled()
      expect(ChatMessageModel.insertMany).toHaveBeenCalledWith([
        { documentId: validDocId, user: validUserId, role: 'user', content: 'What is this?' },
        { documentId: validDocId, user: validUserId, role: 'assistant', content: 'AI Answer' }
      ])
    })

    it('returns a fallback message if no relevant context is found', async () => {
      mockHybridSearch.mockResolvedValueOnce([]) // No context chunks

      const validDocId = '5f8d04f3b54764421b7156d1'
      const validUserId = '5f8d04f3b54764421b7156d2'
      let result = ''
      for await (const chunk of documentChatService.chatWithDocumentStream(validDocId, validUserId, 'Hello')) {
        result += chunk
      }

      expect(result).toBe(
        "I couldn't find any relevant information in this document to answer your question."
      )
      expect(mockChatModelStream).not.toHaveBeenCalled()
    })
  })
})

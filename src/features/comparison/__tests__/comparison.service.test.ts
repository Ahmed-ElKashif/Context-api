import { ComparisonService } from '../comparison.service'
import { ModelRegistry } from '../../../config/models.registry'
import { DocumentModel } from '../../documents/document.model'
import { ComparisonMessageModel } from '../comparison-chat.model'
import { EmbeddingService } from '../../ai/search/vector.service'
import mongoose from 'mongoose'

jest.mock('../../documents/document.model', () => ({
  DocumentModel: {
    findOne: jest.fn()
  }
}))

jest.mock('../../../config/models.registry', () => ({
  ModelRegistry: {
    deepThinkerService: {
      compareDocuments: jest.fn()
    },
    comparisonService: null
  }
}))

jest.mock('../comparison-chat.model', () => ({
  ComparisonMessageModel: {
    find: jest.fn(),
    insertMany: jest.fn()
  }
}))

jest.mock('../../ai/search/vector.service', () => {
  const mockVectorStoreRetrieverInvoke = jest.fn()
  return {
    EmbeddingService: {
      getVectorStore: jest.fn().mockResolvedValue({
        asRetriever: jest.fn().mockReturnValue({
          invoke: mockVectorStoreRetrieverInvoke
        })
      }),
      _mockVectorStoreRetrieverInvoke: mockVectorStoreRetrieverInvoke
    }
  }
})

const mockVectorStoreRetrieverInvoke = (EmbeddingService as any)._mockVectorStoreRetrieverInvoke as jest.Mock

describe('ComparisonService', () => {
  beforeEach(() => {
    ModelRegistry.comparisonService = new ComparisonService({} as any)
  })
  afterEach(() => {
    jest.clearAllMocks()
  })

  describe('performComparison()', () => {
    it('returns 404 if documents are not found', async () => {
      ;(DocumentModel.findOne as jest.Mock).mockResolvedValueOnce(null).mockResolvedValueOnce(null)
      const result = await ModelRegistry.comparisonService.performComparison('user1', 'id1', 'id2')
      expect(result.statusCode).toBe(404)
      expect(result.error).toMatch(/not found or unauthorized/)
    })

    it('returns 400 if documents are not fully analyzed', async () => {
      ;(DocumentModel.findOne as jest.Mock)
        .mockResolvedValueOnce({ aiStatus: 'Pending' })
        .mockResolvedValueOnce({ aiStatus: 'Analyzed' })
      const result = await ModelRegistry.comparisonService.performComparison('user1', 'id1', 'id2')
      expect(result.statusCode).toBe(400)
      expect(result.error).toMatch(/Neural Cortex/)
    })

    it('returns 400 if documents have no extracted text or summary', async () => {
      ;(DocumentModel.findOne as jest.Mock)
        .mockResolvedValueOnce({ aiStatus: 'Analyzed', extractedText: '' })
        .mockResolvedValueOnce({ aiStatus: 'Analyzed', extractedText: 'text' })
      const result = await ModelRegistry.comparisonService.performComparison('user1', 'id1', 'id2')
      expect(result.statusCode).toBe(400)
      expect(result.error).toMatch(/extracted text or a summary/)
    })

    it('calls DeepThinkerService and returns the comparison result', async () => {
      const doc1 = { _id: '1', title: 'Doc 1', aiStatus: 'Analyzed', extractedText: 'text1' }
      const doc2 = { _id: '2', title: 'Doc 2', aiStatus: 'Analyzed', extractedText: 'text2' }
      ;(DocumentModel.findOne as jest.Mock).mockResolvedValueOnce(doc1).mockResolvedValueOnce(doc2)
      
      const mockComparison = { synthesis: 'synthesis' }
      ;(ModelRegistry.deepThinkerService.compareDocuments as jest.Mock).mockResolvedValueOnce(mockComparison)

      const result = await ModelRegistry.comparisonService.performComparison('user1', '1', '2')
      expect(result).toEqual({
        doc1: { _id: '1', title: 'Doc 1' },
        doc2: { _id: '2', title: 'Doc 2' },
        comparison: mockComparison
      })
    })
  })

  describe('getComparisonChatHistory()', () => {
    it('fetches chat history from DB', async () => {
      const mockExec = jest.fn().mockResolvedValue([{ role: 'user', content: 'hello' }])
      const mockSelect = jest.fn().mockReturnValue({ exec: mockExec })
      const mockSort = jest.fn().mockReturnValue({ select: mockSelect })
      ;(ComparisonMessageModel.find as jest.Mock).mockReturnValue({ sort: mockSort })

      const result = await ModelRegistry.comparisonService.getComparisonChatHistory('user1', 'doc1', 'doc2')
      expect(result).toEqual([{ role: 'user', content: 'hello' }])
      expect(ComparisonMessageModel.find).toHaveBeenCalledWith({ user: 'user1', docIdA: 'doc1', docIdB: 'doc2' })
    })
  })

  describe('chatWithComparisonStream()', () => {
    const mockLlmStream = jest.fn()
    const mockLlm = {
      withConfig: jest.fn().mockReturnThis(),
      stream: mockLlmStream
    }

    const mockExec = jest.fn().mockResolvedValue([{ role: 'user', content: 'hi' }])
    const mockLimit = jest.fn().mockReturnValue({ exec: mockExec })
    const mockSort = jest.fn().mockReturnValue({ limit: mockLimit })

    beforeEach(() => {
      ;(ComparisonMessageModel.find as jest.Mock).mockReturnValue({ sort: mockSort })
      ModelRegistry.deepThinkerService = { compareDocuments: jest.fn() } as any
      ModelRegistry.embeddingService = {
        hybridSearch: jest.fn().mockResolvedValue([]),
        reRankChunks: jest.fn().mockImplementation((query, chunks, topK) => chunks),
        getVectorStore: jest.fn().mockReturnValue({
          asRetriever: jest.fn().mockReturnValue({
            invoke: jest.fn().mockResolvedValue([])
          })
        })
      } as any
      ModelRegistry.comparisonService = new ComparisonService(mockLlm as any)
      jest.clearAllMocks()
    })

    it('returns a fallback message if no relevant context is found', async () => {
      ;(DocumentModel.findOne as jest.Mock).mockResolvedValue({ _id: 'docA' })
      ;(ModelRegistry.embeddingService.hybridSearch as jest.Mock).mockResolvedValueOnce([])
      let result = ''
      for await (const chunk of ModelRegistry.comparisonService.chatWithComparisonStream(new mongoose.Types.ObjectId().toHexString(), new mongoose.Types.ObjectId().toHexString(), new mongoose.Types.ObjectId().toHexString(), 'query')) {
        result += chunk
      }
      expect(result).toMatch(/couldn't find any relevant information/)
    })

    it('performs RAG and saves messages on success', async () => {
      ;(DocumentModel.findOne as jest.Mock).mockResolvedValue({ _id: 'docA' })
      ;(ModelRegistry.embeddingService.hybridSearch as jest.Mock).mockResolvedValueOnce([{ pageContent: 'chunk 1' }])
      
      mockLlmStream.mockResolvedValueOnce([{ content: ' AI ' }, { content: 'Response ' }])

      let result = ''
      for await (const chunk of ModelRegistry.comparisonService.chatWithComparisonStream(new mongoose.Types.ObjectId().toHexString(), new mongoose.Types.ObjectId().toHexString(), new mongoose.Types.ObjectId().toHexString(), 'query')) {
        result += chunk
      }
      
      expect(result.trim()).toBe('AI Response')
      expect(ComparisonMessageModel.insertMany).toHaveBeenCalledTimes(1)
    })
  })
})

/**
 * SynthesizerAgent — unit tests
 */

// ─── Module-level mock (hoisted by Jest before imports) ──────────────────────
const mockChainInvoke = jest.fn()

jest.mock('@langchain/core/prompts', () => ({
  ChatPromptTemplate: {
    fromMessages: jest.fn().mockImplementation(() => ({
      pipe: jest.fn().mockReturnValue({
        invoke: mockChainInvoke
      })
    }))
  }
}))

// ─── Import AFTER mock declaration ───────────────────────────────────────────
import { ModelRegistry } from '../../../config/models.registry'
import { SynthesizerAgent } from '../agents/synthesizer.service'

const mockWithConfig = jest.fn().mockReturnThis()
const mockWithStructuredOutput = jest.fn().mockReturnValue({ withConfig: mockWithConfig })
const mockModel = { invoke: jest.fn(), pipe: jest.fn(), withStructuredOutput: mockWithStructuredOutput }

beforeEach(() => {
  ModelRegistry.synthesizerAgent = new SynthesizerAgent(mockModel as any)
  jest.clearAllMocks()
})

// ─────────────────────────────────────────────────────────────────────────────

describe('SynthesizerAgent', () => {
  describe('generateBulkSummary()', () => {
    it('returns formatted markdown from structured model output', async () => {
      mockChainInvoke.mockResolvedValueOnce({
        title: 'Machine Learning Overview',
        overview: 'These documents share machine learning fundamentals.',
        keyTakeaways: ['Focus on neural networks', 'Optimization is key']
      })
      
      const result = await ModelRegistry.synthesizerAgent.generateBulkSummary('doc data payload')
      
      expect(result).toBe(
        '### Machine Learning Overview\n\nThese documents share machine learning fundamentals.\n\n**Key Takeaways:**\n- Focus on neural networks\n- Optimization is key'
      )
    })

    it('passes documentsData to chain.invoke()', async () => {
      mockChainInvoke.mockResolvedValueOnce({
        title: 'Title',
        overview: 'Overview',
        keyTakeaways: []
      })
      await ModelRegistry.synthesizerAgent.generateBulkSummary('MY_DOC_PAYLOAD')
      expect(mockChainInvoke).toHaveBeenCalledWith({ documentsData: 'MY_DOC_PAYLOAD' })
    })

    it('propagates errors from the chain', async () => {
      mockChainInvoke.mockRejectedValueOnce(new Error('API timeout'))
      await expect(ModelRegistry.synthesizerAgent.generateBulkSummary('data')).rejects.toThrow('AI synthesis failed. Please try again.')
    })
  })
})

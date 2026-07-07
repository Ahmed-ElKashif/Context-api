/**
 * SynthesizerAgent — unit tests
 */

import { ModelRegistry } from '../../../config/models.registry'
import { SynthesizerAgent } from '../agents/synthesizer.service'
import { SystemMessage, HumanMessage } from '@langchain/core/messages'

const mockInvoke = jest.fn()
const mockWithConfig = jest.fn().mockReturnValue({ invoke: mockInvoke })
const mockWithStructuredOutput = jest.fn().mockReturnValue({ withConfig: mockWithConfig })

const mockModel = { 
  invoke: mockInvoke, 
  pipe: jest.fn().mockReturnValue({ invoke: mockInvoke }), 
  withStructuredOutput: mockWithStructuredOutput 
}

beforeEach(() => {
  ModelRegistry.synthesizerAgent = new SynthesizerAgent(mockModel as any)
  jest.clearAllMocks()
})

// ─────────────────────────────────────────────────────────────────────────────

describe('SynthesizerAgent', () => {
  describe('generateBulkSummary()', () => {
    it('returns formatted markdown from structured model output', async () => {
      mockInvoke.mockResolvedValueOnce({
        title: 'Machine Learning Overview',
        executiveSummary: 'These documents share machine learning fundamentals in deep detail.',
        keyTakeaways: ['Focus on neural networks', 'Optimization is key']
      })
      
      const result = await ModelRegistry.synthesizerAgent.generateBulkSummary('doc data payload')
      
      expect(result).toBe(
        '### Machine Learning Overview\n\nThese documents share machine learning fundamentals in deep detail.\n\n**Key Takeaways:**\n- Focus on neural networks\n- Optimization is key'
      )
    })

    it('passes SystemMessage and HumanMessage to model.invoke()', async () => {
      mockInvoke.mockResolvedValueOnce({
        title: 'Title',
        executiveSummary: 'Executive Summary',
        keyTakeaways: []
      })
      await ModelRegistry.synthesizerAgent.generateBulkSummary('MY_DOC_PAYLOAD')
      
      expect(mockInvoke).toHaveBeenCalled()
      const callArgs = mockInvoke.mock.calls[0][0]
      expect(callArgs).toHaveLength(2)
      expect(callArgs[0]).toBeInstanceOf(SystemMessage)
      expect(callArgs[1]).toBeInstanceOf(HumanMessage)
      expect((callArgs[1] as HumanMessage).content).toContain('MY_DOC_PAYLOAD')
    })

    it('propagates errors from the model', async () => {
      mockInvoke.mockRejectedValueOnce(new Error('API timeout'))
      await expect(ModelRegistry.synthesizerAgent.generateBulkSummary('data')).rejects.toThrow('AI synthesis failed. Please try again.')
    })
  })
})

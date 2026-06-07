/**
 * OrchestratorService — unit tests
 *
 * Strategy:
 * - Mock @langchain/langgraph/prebuilt so createReactAgent() returns a fake agent
 * - The fake agent's invoke() returns a controlled message array
 * - OrchestratorService.init() is called with a mock BaseChatModel
 *
 * OrchestratorService parses tool_calls from AI messages to extract metadata.
 * We construct fake AI messages that satisfy isAIMessage() by setting _getType().
 */

// ─── Mock model (injected — not used directly, just needs to exist) ───────────
const mockModelInvoke = jest.fn()
const mockModel = {
  withStructuredOutput: jest.fn().mockReturnValue({
    invoke: mockModelInvoke
  })
}

// Full happy-path response: single structured object
const fullModelResponse = {
  type: 'PDF',
  summary: 'A research paper on AI.',
  tags: ['AI', 'Research', 'Deep Learning']
}

import { OrchestratorService } from '../agents/orchestrator.service'

let orchestratorService: OrchestratorService

beforeEach(() => {
  jest.clearAllMocks()
  orchestratorService = new OrchestratorService(mockModel as any)
})

// ─────────────────────────────────────────────────────────────────────────────

describe('OrchestratorService', () => {
  describe('analyzeDocumentMetadata()', () => {
    it('extracts type, summary, and tags directly from model output', async () => {
      mockModelInvoke.mockResolvedValueOnce(fullModelResponse)

      const result = await orchestratorService.analyzeDocumentMetadata(
        'doc123',
        'Text content of the PDF...'
      )

      expect(result.type).toBe('PDF')
      expect(result.summary).toBe('A research paper on AI.')
      expect(result.tags).toEqual(['AI', 'Research', 'Deep Learning'])
    })

    it('returns safe defaults when model returns empty object', async () => {
      mockModelInvoke.mockResolvedValueOnce({})
      const result = await orchestratorService.analyzeDocumentMetadata('doc123', 'Some text')
      expect(result.type).toBe('TextSnippet')
      expect(result.summary).toBe('Summary could not be generated.')
      expect(result.tags).toEqual(['Uncategorized'])
    })



    it('throws when model.invoke() rejects', async () => {
      mockModelInvoke.mockRejectedValueOnce(new Error('Model crash'))
      await expect(
        orchestratorService.analyzeDocumentMetadata('doc123', 'text')
      ).rejects.toThrow('Orchestrator execution failed.')
    })
  })
})

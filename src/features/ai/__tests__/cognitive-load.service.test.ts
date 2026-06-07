import { CognitiveLoadService } from '../agents/cognitive-load.service'
import { ModelRegistry } from '../../../config/models.registry'

// ─── Mock: inject a Runnable (already withStructuredOutput-wrapped) ───────────
// CognitiveLoadService.init() accepts a pre-wrapped Runnable — plain object is fine.
const mockInvoke = jest.fn()
const mockModel = { invoke: mockInvoke }

beforeEach(() => {
  jest.clearAllMocks()
  ModelRegistry.cognitiveLoadService = new CognitiveLoadService(mockModel as any)
})

// ─────────────────────────────────────────────────────────────────────────────

describe('CognitiveLoadService', () => {
  describe('evaluateText()', () => {
    it('returns Light/score 1 immediately for empty string — no model call', async () => {
      const result = await ModelRegistry.cognitiveLoadService.evaluateText('', 'TextSnippet')
      expect(result).toEqual({
        load: 'Light',
        score: 1,
        reason: 'Document is empty or mostly images.'
      })
      expect(mockInvoke).not.toHaveBeenCalled()
    })

    it('returns Light/score 1 immediately for whitespace-only text — no model call', async () => {
      const result = await ModelRegistry.cognitiveLoadService.evaluateText('   \n  ', 'TextSnippet')
      expect(result).toEqual({
        load: 'Light',
        score: 1,
        reason: 'Document is empty or mostly images.'
      })
      expect(mockInvoke).not.toHaveBeenCalled()
    })

    it('returns Light/score 1 immediately for undefined — no model call', async () => {
      const result = await ModelRegistry.cognitiveLoadService.evaluateText(undefined, 'TextSnippet')
      expect(result).toEqual({
        load: 'Light',
        score: 1,
        reason: 'Document is empty or mostly images.'
      })
      expect(mockInvoke).not.toHaveBeenCalled()
    })

    it('calls model.invoke() with correct SystemMessage + HumanMessage for real text', async () => {
      const expected = { load: 'Heavy', score: 9, reason: 'Highly technical content.' }
      mockInvoke.mockResolvedValueOnce(expected)

      const result = await ModelRegistry.cognitiveLoadService.evaluateText('Quantum entanglement involves...', 'TextSnippet')
      expect(result).toEqual(expected)
      expect(mockInvoke).toHaveBeenCalledTimes(1)

      const [messages] = mockInvoke.mock.calls[0]
      expect(messages).toHaveLength(2)
      expect(messages[0]._getType()).toBe('system')
      expect(messages[1]._getType()).toBe('human')
    })

    it('truncates text longer than 4000 chars before sending to model', async () => {
      mockInvoke.mockResolvedValueOnce({ load: 'Medium', score: 5, reason: 'Standard text.' })
      const longText = 'a'.repeat(10_000)
      await ModelRegistry.cognitiveLoadService.evaluateText(longText, 'TextSnippet')

      const [messages] = mockInvoke.mock.calls[0]
      const humanContent = messages[1].content as string
      expect(humanContent.length).toBeLessThanOrEqual(4300) // ~4000 chars + label prefix + ellipsis markers
    })

    it('returns Medium fallback when model.invoke() throws', async () => {
      mockInvoke.mockRejectedValueOnce(new Error('OpenAI rate limit'))
      const result = await ModelRegistry.cognitiveLoadService.evaluateText('Some real document text here.', 'TextSnippet')
      expect(result).toEqual({
        load: 'Medium',
        score: 5,
        reason: 'AI analysis failed; defaulted to Medium.'
      })
    })
  })
})

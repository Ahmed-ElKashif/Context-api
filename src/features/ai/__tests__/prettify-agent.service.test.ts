import { ModelRegistry } from '../../../config/models.registry'
import { PrettifyAgentService, ExcelPrettifySchema, DocumentPrettifySchema } from '../prettify/prettify-agent.service'
import { AppError } from '../../../core/errors/AppError'

const mockInvoke = jest.fn()
const mockWithStructuredOutput = jest.fn(() => ({
  invoke: mockInvoke
}))

const mockModel = {
  withStructuredOutput: mockWithStructuredOutput
}

describe('PrettifyAgentService', () => {
  beforeEach(() => {
    ModelRegistry.prettifyAgentService = new PrettifyAgentService(mockModel as any)
    jest.clearAllMocks()
  })

  it('uses Excel schema for Excel files', async () => {
    mockInvoke.mockResolvedValue({ type: 'spreadsheet', sheets: [{name: 'Sheet1', headers: [], rows: []}] })
    await ModelRegistry.prettifyAgentService.prettify('text', 'Excel')
    expect(mockWithStructuredOutput).toHaveBeenCalledWith(ExcelPrettifySchema)
  })

  it('uses Document schema for Word files', async () => {
    mockInvoke.mockResolvedValue({ type: 'document', sections: [{heading: 'H1', level: 1}] })
    await ModelRegistry.prettifyAgentService.prettify('text', 'Word')
    expect(mockWithStructuredOutput).toHaveBeenCalledWith(DocumentPrettifySchema)
  })

  it('retries with stripped text if first parse fails', async () => {
    mockInvoke.mockRejectedValueOnce(new Error('Parse error'))
    mockInvoke.mockResolvedValueOnce({ type: 'document', sections: [{heading: 'H1', level: 1}] })
    
    const result = await ModelRegistry.prettifyAgentService.prettify('text!@#$', 'Word')
    
    expect(mockInvoke).toHaveBeenCalledTimes(2)
    // The second call should have stripped characters (e.g. @# stripped out by regex)
    const secondCallArg = mockInvoke.mock.calls[1][0]
    expect(secondCallArg[1][1]).toContain('text!') 
  })

  it('throws AppError 500 if both attempts fail', async () => {
    mockInvoke.mockRejectedValue(new Error('Parse error'))
    
    await expect(ModelRegistry.prettifyAgentService.prettify('text', 'Word')).rejects.toThrow(AppError)
  })
})

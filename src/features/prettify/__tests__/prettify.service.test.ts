import { PrettifyService } from '../prettify.service'
import { DocumentModel } from '../../documents/document.model'
import { PrettifyValidatorService } from '../../ai/prettify/prettify-validator.service'
import { ModelRegistry } from '../../../config/models.registry'
import { AppError } from '../../../core/errors/AppError'
import { PrettifyLimitError } from '../../../core/errors/PrettifyLimitError'

jest.mock('../../documents/document.model')
jest.mock('../../ai/prettify/prettify-validator.service')
jest.mock('../../ai/prettify/prettify-agent.service')

describe('PrettifyService', () => {
  const mockDoc = {
    _id: 'doc1',
    user: { toString: () => 'user1' },
    fileType: 'Word',
    extractedText: 'raw content',
    aiStatus: 'Analyzed',
    prettifiedJson: null,
    markModified: jest.fn(),
    save: jest.fn()
  }

  beforeEach(() => {
    jest.clearAllMocks()
    ;(DocumentModel.findById as jest.Mock).mockResolvedValue(mockDoc)
    ModelRegistry.prettifyAgentService = { prettify: jest.fn() } as any
  })

  it('returns cached result if it exists', async () => {
    const cachedDoc = { ...mockDoc, prettifiedJson: { cached: true }, save: jest.fn() }
    ;(DocumentModel.findById as jest.Mock).mockResolvedValue(cachedDoc)

    const result = await PrettifyService.prettify('doc1', 'user1')

    expect(result).toEqual({ data: { cached: true }, cached: true })
    expect(PrettifyValidatorService.validate).not.toHaveBeenCalled()
    expect(ModelRegistry.prettifyAgentService.prettify).not.toHaveBeenCalled()
  })

  it('throws 404 if document not found', async () => {
    ;(DocumentModel.findById as jest.Mock).mockResolvedValue(null)
    await expect(PrettifyService.prettify('doc1', 'user1')).rejects.toThrow(AppError)
  })

  it('throws 403 if user does not own document', async () => {
    await expect(PrettifyService.prettify('doc1', 'user2')).rejects.toThrow(AppError)
  })

  it('throws 400 if extractedText is empty', async () => {
    const emptyDoc = { ...mockDoc, extractedText: '   ', save: jest.fn() }
    ;(DocumentModel.findById as jest.Mock).mockResolvedValue(emptyDoc)
    await expect(PrettifyService.prettify('doc1', 'user1')).rejects.toThrow(AppError)
  })

  it('propagates PrettifyLimitError from validator', async () => {
    const limitError = new PrettifyLimitError({ fileType: 'Word', limit: {}, actual: {}, message: 'err', suggestion: 'sug' })
    ;(PrettifyValidatorService.validate as jest.Mock).mockImplementationOnce(() => { throw limitError })

    await expect(PrettifyService.prettify('doc1', 'user1')).rejects.toThrow(PrettifyLimitError)
    expect(ModelRegistry.prettifyAgentService.prettify).not.toHaveBeenCalled()
  })

  it('calls AI agent and saves result on success', async () => {
    const mockResult = { type: 'document', sections: [] }
    ;(ModelRegistry.prettifyAgentService.prettify as jest.Mock).mockResolvedValue(mockResult)

    const result = await PrettifyService.prettify('doc1', 'user1')

    expect(result).toEqual({ data: mockResult, cached: false })
    expect(mockDoc.save).toHaveBeenCalled()
    expect(mockDoc.prettifiedJson).toEqual(mockResult)
    expect(mockDoc.markModified).toHaveBeenCalledWith('prettifiedJson')
  })
})

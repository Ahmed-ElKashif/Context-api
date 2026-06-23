/**
 * UploadService — unit tests
 */

const mockPipe         = jest.fn()
const mockUploadStream = jest.fn()
const mockUploader     = { upload_stream: mockUploadStream }

jest.mock('../../../config/cloudinary', () => ({
  configureCloudinary: jest.fn(() => ({ uploader: mockUploader }))
}))

jest.mock('streamifier', () => ({
  createReadStream: jest.fn(() => ({ pipe: mockPipe }))
}))

jest.mock('../document.repository')
jest.mock('../../folders/folder.repository')
jest.mock('../../../core/services/resource-cleanup.service')
jest.mock('../../../core/services/token-budget.service', () => ({
  TokenBudgetService: {
    checkBudget: jest.fn().mockResolvedValue({ allowed: true, tokensUsed: 100 }),
    deductTokens: jest.fn().mockResolvedValue(true)
  }
}))

jest.mock('../../../core/queue/ai-queue.service', () => ({
  AIQueueService: {
    enqueueDocumentAnalysis: jest.fn().mockResolvedValue(undefined)
  }
}))

import { UploadService } from '../upload/upload.service'
import { DocumentRepository } from '../document.repository'
import { FolderRepository } from '../../folders/folder.repository'
import { AIQueueService } from '../../../core/queue/ai-queue.service'

const makeFile = (
  name: string,
  mimeType: string = 'application/pdf',
  size: number = 1024
): Express.Multer.File =>
  ({
    fieldname:    'files',
    originalname: name,
    encoding:     '7bit',
    mimetype:     mimeType,
    buffer:       Buffer.from('fake content'),
    size,
    stream:       null as any,
    destination:  '',
    filename:     name,
    path:         ''
  })

const simulateCloudinarySuccess = (url = 'https://cdn.example.com/file.pdf', id = 'pub-id') => {
  mockUploadStream.mockImplementation((_opts: any, cb: any) => {
    cb(null, { secure_url: url, public_id: id })
    return {}
  })
}

beforeEach(() => {
  jest.clearAllMocks()
  ;(AIQueueService.enqueueDocumentAnalysis as jest.Mock).mockResolvedValue(undefined)
})

describe('UploadService', () => {
  describe('uploadTextSnippet()', () => {
    const userId   = 'user1'
    const snippetDoc = { _id: 'doc1', title: 'My Snippet', toObject: jest.fn().mockReturnValue({ _id: 'doc1', title: 'My Snippet' }) }

    it('creates "Random files" folder when it does not exist', async () => {
      ;(FolderRepository.findByNameAndParent as jest.Mock).mockResolvedValueOnce(null)
      ;(FolderRepository.create as jest.Mock).mockResolvedValueOnce({ _id: 'folder1', isPinned: true })
      ;(DocumentRepository.create as jest.Mock).mockResolvedValueOnce(snippetDoc)
      ;(FolderRepository.updateById as jest.Mock).mockResolvedValue(null)

      await UploadService.uploadTextSnippet(userId, { extractedText: 'Hello world' })

      expect(FolderRepository.create).toHaveBeenCalledWith(
        expect.objectContaining({ name: 'Random files', isPinned: true })
      )
    })

    it('pins an existing but un-pinned "Random files" folder', async () => {
      ;(FolderRepository.findByNameAndParent as jest.Mock).mockResolvedValueOnce({ _id: 'f1', isPinned: false })
      ;(FolderRepository.updateById as jest.Mock).mockResolvedValue(null)
      ;(DocumentRepository.create as jest.Mock).mockResolvedValueOnce(snippetDoc)

      await UploadService.uploadTextSnippet(userId, { extractedText: 'Hello' })

      expect(FolderRepository.create).not.toHaveBeenCalled()
      expect(FolderRepository.updateById).toHaveBeenCalledWith('f1', { isPinned: true })
    })

    it('reuses existing pinned folder without creating a new one', async () => {
      ;(FolderRepository.findByNameAndParent as jest.Mock).mockResolvedValueOnce({ _id: 'f1', isPinned: true })
      ;(DocumentRepository.create as jest.Mock).mockResolvedValueOnce(snippetDoc)
      ;(FolderRepository.updateById as jest.Mock).mockResolvedValue(null)

      await UploadService.uploadTextSnippet(userId, { extractedText: 'Hello' })

      expect(FolderRepository.create).not.toHaveBeenCalled()
    })

    it('generates a default title from extractedText when no title is provided', async () => {
      ;(FolderRepository.findByNameAndParent as jest.Mock).mockResolvedValueOnce({ _id: 'f1', isPinned: true })
      ;(FolderRepository.updateById as jest.Mock).mockResolvedValue(null)
      ;(DocumentRepository.create as jest.Mock).mockResolvedValueOnce(snippetDoc)

      await UploadService.uploadTextSnippet(userId, { extractedText: 'The quick brown fox jumps' })

      expect(DocumentRepository.create).toHaveBeenCalledWith(
        expect.objectContaining({ title: 'Snippet: The quick brown fox ...' })
      )
    })

    it('uses the provided title when given', async () => {
      ;(FolderRepository.findByNameAndParent as jest.Mock).mockResolvedValueOnce({ _id: 'f1', isPinned: true })
      ;(FolderRepository.updateById as jest.Mock).mockResolvedValue(null)
      ;(DocumentRepository.create as jest.Mock).mockResolvedValueOnce(snippetDoc)

      await UploadService.uploadTextSnippet(userId, { title: 'My custom title', extractedText: 'Content' })

      expect(DocumentRepository.create).toHaveBeenCalledWith(
        expect.objectContaining({ title: 'My custom title' })
      )
    })

    it('returns the created snippet document', async () => {
      ;(FolderRepository.findByNameAndParent as jest.Mock).mockResolvedValueOnce({ _id: 'f1', isPinned: true })
      ;(FolderRepository.updateById as jest.Mock).mockResolvedValue(null)
      ;(DocumentRepository.create as jest.Mock).mockResolvedValueOnce(snippetDoc)

      const result = await UploadService.uploadTextSnippet(userId, { extractedText: 'Hello' })

      expect(result).toEqual({ _id: 'doc1', title: 'My Snippet', warning: undefined })
    })
  })

  describe('uploadPhysicalFiles()', () => {
    const userId = 'user1'

    it('skips duplicate files detected by SHA-256 hash', async () => {
      ;(DocumentRepository.countByFilter as jest.Mock).mockResolvedValueOnce(1)

      const files = [makeFile('report.pdf')]
      const result = await UploadService.uploadPhysicalFiles(userId, files, undefined, [])

      expect(result.skippedFiles).toContain('report.pdf')
      expect(result.createdDocs).toHaveLength(0)
      expect(mockUploadStream).not.toHaveBeenCalled()
    })

    it('returns empty createdDocs array when ALL files are duplicates', async () => {
      ;(DocumentRepository.countByFilter as jest.Mock)
        .mockResolvedValueOnce(1)
        .mockResolvedValueOnce(1)

      const files = [makeFile('a.pdf'), makeFile('b.pdf')]
      const result = await UploadService.uploadPhysicalFiles(userId, files, undefined, [])

      expect(result.createdDocs).toHaveLength(0)
      expect(result.skippedFiles).toHaveLength(2)
    })

    it('uploads new files to Cloudinary and inserts them into the DB', async () => {
      simulateCloudinarySuccess()
      ;(DocumentRepository.countByFilter as jest.Mock).mockResolvedValueOnce(0)
      ;(DocumentRepository.findByFilter as jest.Mock).mockResolvedValueOnce([])
      ;(FolderRepository.findByNameAndParent as jest.Mock).mockResolvedValueOnce(null)
      ;(FolderRepository.create as jest.Mock).mockResolvedValueOnce({ _id: 'folder1' })
      ;(DocumentRepository.insertMany as jest.Mock).mockResolvedValueOnce([
        { _id: 'doc1', title: 'report.pdf' }
      ])
      ;(FolderRepository.updateMany as jest.Mock).mockResolvedValue(null)

      const files = [makeFile('report.pdf', 'application/pdf')]
      const result = await UploadService.uploadPhysicalFiles(userId, files, undefined, ['/report.pdf'])

      expect(mockUploadStream).toHaveBeenCalled()
      expect(DocumentRepository.insertMany).toHaveBeenCalled()
      expect(result.createdDocs).toHaveLength(1)
      expect(result.skippedFiles).toHaveLength(0)
    })

    it('fires AI processing for successfully uploaded documents', async () => {
      simulateCloudinarySuccess()
      ;(DocumentRepository.countByFilter as jest.Mock).mockResolvedValueOnce(0)
      ;(DocumentRepository.findByFilter as jest.Mock).mockResolvedValueOnce([])
      ;(FolderRepository.findByNameAndParent as jest.Mock).mockResolvedValueOnce(null)
      ;(FolderRepository.create as jest.Mock).mockResolvedValueOnce({ _id: 'folder1' })
      ;(DocumentRepository.insertMany as jest.Mock).mockResolvedValueOnce([
        { _id: { toString: () => 'doc1' }, title: 'report.pdf' }
      ])
      ;(FolderRepository.updateMany as jest.Mock).mockResolvedValue(null)

      const files = [makeFile('report.pdf')]
      await UploadService.uploadPhysicalFiles(userId, files, undefined, [])

      expect(AIQueueService.enqueueDocumentAnalysis).toHaveBeenCalled()
    })

    it('sets aiStatus to Pending for physical file uploads', async () => {
      simulateCloudinarySuccess()
      ;(DocumentRepository.countByFilter as jest.Mock).mockResolvedValueOnce(0)
      ;(DocumentRepository.findByFilter as jest.Mock).mockResolvedValueOnce([])
      ;(FolderRepository.findByNameAndParent as jest.Mock).mockResolvedValueOnce(null)
      ;(FolderRepository.create as jest.Mock).mockResolvedValueOnce({ _id: 'f1' })
      ;(DocumentRepository.insertMany as jest.Mock).mockResolvedValueOnce([{ _id: 'doc1' }])
      ;(FolderRepository.updateMany as jest.Mock).mockResolvedValue(null)

      const files = [makeFile('report.pdf')]
      await UploadService.uploadPhysicalFiles(userId, files, undefined, [])

      const insertedDocs = (DocumentRepository.insertMany as jest.Mock).mock.calls[0][0]
      expect(insertedDocs[0].aiStatus).toBe('Pending')
    })

    it('assigns Heavy cognitiveLoad to files over 5 MB', async () => {
      simulateCloudinarySuccess()
      const bigFileSizeBytes = 6 * 1024 * 1024 // 6 MB
      ;(DocumentRepository.countByFilter as jest.Mock).mockResolvedValueOnce(0)
      ;(DocumentRepository.findByFilter as jest.Mock).mockResolvedValueOnce([])
      ;(FolderRepository.findByNameAndParent as jest.Mock).mockResolvedValueOnce(null)
      ;(FolderRepository.create as jest.Mock).mockResolvedValueOnce({ _id: 'f1' })
      ;(DocumentRepository.insertMany as jest.Mock).mockResolvedValueOnce([{ _id: 'doc1' }])
      ;(FolderRepository.updateMany as jest.Mock).mockResolvedValue(null)

      const files = [makeFile('big.pdf', 'application/pdf', bigFileSizeBytes)]
      await UploadService.uploadPhysicalFiles(userId, files, undefined, [])

      const insertedDocs = (DocumentRepository.insertMany as jest.Mock).mock.calls[0][0]
      expect(insertedDocs[0].cognitiveLoad).toBe('Heavy')
    })

    it('infers correct fileType from MIME type', async () => {
      simulateCloudinarySuccess()
      ;(DocumentRepository.countByFilter as jest.Mock).mockResolvedValueOnce(0)
      ;(DocumentRepository.findByFilter as jest.Mock).mockResolvedValueOnce([])
      ;(FolderRepository.findByNameAndParent as jest.Mock).mockResolvedValueOnce(null)
      ;(FolderRepository.create as jest.Mock).mockResolvedValueOnce({ _id: 'f1' })
      ;(DocumentRepository.insertMany as jest.Mock).mockResolvedValueOnce([{ _id: 'doc1' }])
      ;(FolderRepository.updateMany as jest.Mock).mockResolvedValue(null)

      const files = [makeFile('photo.jpg', 'image/jpeg')]
      await UploadService.uploadPhysicalFiles(userId, files, undefined, [])

      const insertedDocs = (DocumentRepository.insertMany as jest.Mock).mock.calls[0][0]
      expect(insertedDocs[0].fileType).toBe('Image')
    })
  })
})

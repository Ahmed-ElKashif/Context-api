import { DocumentService } from '../document.service'
import { DocumentRepository } from '../document.repository'
import { FolderRepository } from '../../folders/folder.repository'
import { ResourceCleanupService } from '../../../core/services/resource-cleanup.service'

jest.mock('../document.repository')
jest.mock('../../folders/folder.repository')
jest.mock('../../../core/services/resource-cleanup.service')
jest.mock('../../../config/cloudinary', () => ({
  configureCloudinary: jest.fn()
}))
jest.mock('../../users/user.model', () => ({
  User: {
    updateOne: jest.fn()
  }
}))

beforeEach(() => {
  jest.clearAllMocks()
})

describe('DocumentService', () => {
  describe('getAll()', () => {
    it('applies basic filters and returns documents and total count', async () => {
      ;(DocumentRepository.findByFilter as jest.Mock).mockResolvedValueOnce([{ _id: 'doc1' }])
      ;(DocumentRepository.countByFilter as jest.Mock).mockResolvedValueOnce(1)

      const filters = { fileType: 'PDF' }
      const result = await DocumentService.getAll('user1', filters, 0, 10, 'createdAt', -1)

      expect(DocumentRepository.findByFilter).toHaveBeenCalledWith(
        { user: 'user1', fileType: 'PDF' },
        { createdAt: -1 },
        0,
        10,
        '-extractedText -__v'
      )
      expect(result.documents).toEqual([{ _id: 'doc1' }])
      expect(result.totalDocuments).toBe(1)
    })

    it('escapes and applies regex for semanticPath', async () => {
      ;(DocumentRepository.findByFilter as jest.Mock).mockResolvedValueOnce([])
      ;(DocumentRepository.countByFilter as jest.Mock).mockResolvedValueOnce(0)

      const filters = { semanticPath: '/My/Folder/' }
      await DocumentService.getAll('user1', filters, 0, 10, 'createdAt', -1)

      expect(DocumentRepository.findByFilter).toHaveBeenCalledWith(
        { user: 'user1', semanticPath: { $regex: '^/?My/Folder(/|$)', $options: 'i' } },
        { createdAt: -1 },
        0,
        10,
        '-extractedText -__v'
      )
    })
  })

  describe('updateById()', () => {
    it('updates document fields and touches parent folder if present', async () => {
      const mockDoc = { _id: 'doc1', title: 'Old', folder: 'folder1' }
      ;(DocumentRepository.findByIdAndUser as jest.Mock).mockResolvedValueOnce(mockDoc)
      ;(DocumentRepository.updateByIdAndUser as jest.Mock).mockResolvedValueOnce({ ...mockDoc, title: 'New' })
      ;(FolderRepository.updateById as jest.Mock).mockResolvedValueOnce(true)

      const result = await DocumentService.updateById('user1', 'doc1', { title: 'New' })

      expect(result?.title).toBe('New')
      expect(FolderRepository.updateById).toHaveBeenCalledWith('folder1', {
        updatedAt: expect.any(Date)
      })
    })
  })

  describe('deleteById()', () => {
    it('deletes from db and cascades via ResourceCleanupService', async () => {
      const mockDoc = { _id: 'doc1', fileType: 'PDF', folder: 'folder1' }
      ;(DocumentRepository.findByIdAndUser as jest.Mock).mockResolvedValueOnce(mockDoc)
      ;(DocumentRepository.deleteByIdAndUser as jest.Mock).mockResolvedValueOnce(true)
      ;(FolderRepository.updateById as jest.Mock).mockResolvedValueOnce({ _id: 'folder1', name: 'My Folder' })

      const success = await DocumentService.deleteById('user1', 'doc1')

      expect(success).toBe(true)
      expect(DocumentRepository.deleteByIdAndUser).toHaveBeenCalledWith('doc1', 'user1')
      expect(ResourceCleanupService.triggerDocumentCleanup).toHaveBeenCalledWith('user1', ['doc1'], [])
      expect(FolderRepository.updateById).toHaveBeenCalledWith('folder1', { updatedAt: expect.any(Date) })
    })
  })

  describe('bulkDelete()', () => {
    it('deletes multiple docs and cascades via ResourceCleanupService', async () => {
      const mockDocs = [
        { _id: 'd1', folder: 'f1' },
        { _id: 'd2', folder: 'f1' },
        { _id: 'd3', folder: 'f2' }
      ]
      ;(DocumentRepository.findByFilter as jest.Mock).mockResolvedValueOnce(mockDocs)
      ;(DocumentRepository.deleteMany as jest.Mock).mockResolvedValueOnce({ deletedCount: 3 })
      ;(FolderRepository.updateMany as jest.Mock).mockResolvedValueOnce(true)
      ;(FolderRepository.findByFilter as jest.Mock).mockResolvedValueOnce([]) // for empty 'Random files' cleanup

      const res = await DocumentService.bulkDelete('user1', ['d1', 'd2', 'd3'])

      expect(res.deletedCount).toBe(3)
      expect(FolderRepository.updateMany).toHaveBeenCalledWith(
        { _id: { $in: ['f1', 'f2'] } },
        { updatedAt: expect.any(Date) }
      )
      expect(ResourceCleanupService.triggerDocumentCleanup).toHaveBeenCalledWith('user1', ['d1', 'd2', 'd3'], [])
    })
  })

  describe('getStatuses()', () => {
    it('returns selected document fields', async () => {
      ;(DocumentRepository.findByFilter as jest.Mock).mockResolvedValueOnce([
        { _id: 'd1', title: 'Doc 1', aiStatus: 'completed' }
      ])

      const result = await DocumentService.getStatuses('u1', ['d1'])

      expect(DocumentRepository.findByFilter).toHaveBeenCalledWith(
        { _id: { $in: ['d1'] }, user: 'u1' },
        undefined, undefined, undefined,
        '_id title aiStatus tags cognitiveLoad summary'
      )
      expect(result[0].aiStatus).toBe('completed')
    })
  })
})

import { FolderService } from '../folder.service'
import { FolderRepository } from '../folder.repository'
import { DocumentRepository } from '../../documents/document.repository'
import { ResourceCleanupService } from '../../../core/services/resource-cleanup.service'

// Mock dependencies
jest.mock('../folder.repository')
jest.mock('../../documents/document.repository')
jest.mock('../../../core/services/resource-cleanup.service')
jest.mock('../../../config/cloudinary', () => ({
  configureCloudinary: jest.fn()
}))
jest.mock('../../../config/models.registry', () => ({
  ModelRegistry: {
    embeddingService: { deleteDocumentChunks: jest.fn() }
  }
}))
jest.mock('mongoose', () => {
  const originalMongoose = jest.requireActual('mongoose')
  return {
    ...originalMongoose,
    startSession: jest.fn().mockResolvedValue({
      startTransaction: jest.fn(),
      commitTransaction: jest.fn(),
      abortTransaction: jest.fn(),
      endSession: jest.fn()
    })
  }
})

beforeEach(() => {
  jest.clearAllMocks()
})

describe('FolderService', () => {
  describe('createFolder()', () => {
    it('returns error if folder already exists', async () => {
      ;(FolderRepository.findByNameAndParent as jest.Mock).mockResolvedValueOnce({ _id: 'existing' })

      const result = await FolderService.createFolder('user1', 'Finance', 'parent1')

      expect(result.error).toBe('Folder name already exists in this destination.')
      expect(FolderRepository.create).not.toHaveBeenCalled()
    })

    it('returns error if parent folder not found', async () => {
      ;(FolderRepository.findByNameAndParent as jest.Mock).mockResolvedValueOnce(null)
      ;(FolderRepository.findByIdAndUser as jest.Mock).mockResolvedValueOnce(null)

      const result = await FolderService.createFolder('user1', 'Finance', 'parent1')

      expect(result.error).toBe('Parent folder not found.')
      expect(FolderRepository.create).not.toHaveBeenCalled()
    })

    it('creates top-level folder successfully', async () => {
      ;(FolderRepository.findByNameAndParent as jest.Mock).mockResolvedValueOnce(null)
      ;(FolderRepository.create as jest.Mock).mockResolvedValueOnce({ _id: 'f1', name: 'Finance' })

      const result = await FolderService.createFolder('user1', 'Finance')

      expect(result.folder).toEqual({ _id: 'f1', name: 'Finance' })
      expect(FolderRepository.create).toHaveBeenCalledWith({
        name: 'Finance',
        user: 'user1',
        parentFolder: null,
        path: 'Finance'
      })
    })

    it('creates sub-folder and appends to parent path', async () => {
      ;(FolderRepository.findByNameAndParent as jest.Mock).mockResolvedValueOnce(null)
      ;(FolderRepository.findByIdAndUser as jest.Mock).mockResolvedValueOnce({ _id: 'parent1', path: 'Finance' })
      ;(FolderRepository.create as jest.Mock).mockResolvedValueOnce({ _id: 'f2', name: 'Q1' })

      const result = await FolderService.createFolder('user1', 'Q1', 'parent1')

      expect(result.folder).toEqual({ _id: 'f2', name: 'Q1' })
      expect(FolderRepository.create).toHaveBeenCalledWith({
        name: 'Q1',
        user: 'user1',
        parentFolder: 'parent1',
        path: 'Finance/Q1'
      })
    })
  })

  describe('updateFolder()', () => {
    it('returns error if target folder not found', async () => {
      ;(FolderRepository.findByIdAndUser as jest.Mock).mockResolvedValueOnce(null)
      const result = await FolderService.updateFolder('user1', 'f1', { name: 'NewName' })
      expect(result.error).toBe('Folder not found.')
    })

    it('returns error if new name collides with existing folder', async () => {
      ;(FolderRepository.findByIdAndUser as jest.Mock).mockResolvedValueOnce({ _id: 'f1', name: 'OldName', parentFolder: 'p1' })
      ;(FolderRepository.findByNameAndParent as jest.Mock).mockResolvedValueOnce({ _id: 'collision' })

      const result = await FolderService.updateFolder('user1', 'f1', { name: 'NewName' })
      expect(result.error).toBe('Name already in use in this destination.')
    })

    it('renames folder and updates its path correctly', async () => {
      const mockFolder = {
        _id: 'f1',
        name: 'OldName',
        path: 'Root/OldName',
        parentFolder: 'p1'
      }

      ;(FolderRepository.findByIdAndUser as jest.Mock).mockResolvedValueOnce(mockFolder)
      ;(FolderRepository.findByNameAndParent as jest.Mock).mockResolvedValueOnce(null)
      ;(FolderRepository.updateById as jest.Mock).mockResolvedValueOnce({
        ...mockFolder, name: 'NewName', path: 'Root/NewName', updatedAt: new Date()
      })
      ;(FolderRepository.findByFilter as jest.Mock).mockResolvedValueOnce([]) // descendant folders
      ;(FolderRepository.bulkWrite as jest.Mock).mockResolvedValueOnce({ modifiedCount: 0 })

      const result = await FolderService.updateFolder('user1', 'f1', { name: 'NewName' })

      expect(result.folder?.name).toBe('NewName')
      expect(result.folder?.path).toBe('Root/NewName')
      expect(FolderRepository.updateById).toHaveBeenCalled()
    })
  })

  describe('deleteFolderWithContents()', () => {
    it('returns 404 if the target folder does not exist', async () => {
      ;(FolderRepository.findByIdAndUser as jest.Mock).mockResolvedValueOnce(null)
      const result = await FolderService.deleteFolderWithContents('user1', 'f1')
      expect(result.error).toBe('Folder not found.')
    })

    it('delegates deletion to ResourceCleanupService', async () => {
      const targetFolder = { _id: 'root', path: 'Root' }
      const subFolders = [{ _id: 'root' }, { _id: 'f1' }, { _id: 'f2' }]
      const docs = [
        { _id: 'd1', fileType: 'PDF', cloudinaryPublicId: 'pub1' },
        { _id: 'd2', fileType: 'Word', cloudinaryPublicId: 'pub2' }
      ]

      ;(FolderRepository.findByIdAndUser as jest.Mock).mockResolvedValueOnce(targetFolder)
      ;(FolderRepository.findByFilter as jest.Mock).mockResolvedValueOnce(subFolders)
      ;(DocumentRepository.findByFilter as jest.Mock).mockResolvedValueOnce(docs)
      
      const result = await FolderService.deleteFolderWithContents('user1', 'root')

      expect(result.foldersDeleted).toBe(3)
      expect(result.documentsDeleted).toBe(2)
      
      expect(ResourceCleanupService.triggerDocumentCleanup).toHaveBeenCalledWith(
        'user1',
        ['d1', 'd2'],
        [
          { publicId: 'pub1', resourceType: 'image' },
          { publicId: 'pub2', resourceType: 'raw' }
        ]
      )
    })
  })

  describe('getTree()', () => {
    it('returns sorted folder tree', async () => {
      const tree = [{ _id: 'f1' }]
      ;(FolderRepository.findByFilter as jest.Mock).mockResolvedValueOnce(tree)

      const result = await FolderService.getTree('user1')

      expect(FolderRepository.findByFilter).toHaveBeenCalledWith({ user: 'user1' }, { name: 1 })
      expect(result).toEqual(tree)
    })
  })

  describe('getContents()', () => {
    it('handles pagination properly', async () => {
      const mockFolders = [{ _id: 'f1' }, { _id: 'f2' }]
      const mockDocs = [{ _id: 'd1' }, { _id: 'd2' }, { _id: 'd3' }]
      
      ;(FolderRepository.countByFilter as jest.Mock).mockResolvedValue(2)
      ;(DocumentRepository.countByFilter as jest.Mock).mockResolvedValue(5)
      
      ;(FolderRepository.findByFilter as jest.Mock).mockResolvedValueOnce(mockFolders)
      ;(DocumentRepository.findByFilter as jest.Mock).mockResolvedValueOnce(mockDocs)
      
      ;(FolderRepository.findByIdAndUser as jest.Mock).mockResolvedValueOnce({ _id: 'target', name: 'target', path: 'target' })
      ;(FolderRepository.findByPathAndUser as jest.Mock).mockResolvedValueOnce({ _id: 'target', name: 'target' })
      
      // skip 0, limit 5
      const result = await FolderService.getContents('user1', 'target', 0, 5, undefined, undefined, 'updatedAt', 1)
      
      expect(result.folders).toEqual([
        { _id: 'f1', itemCount: 7, type: 'folder' },
        { _id: 'f2', itemCount: 7, type: 'folder' }
      ])
      expect(result.documents).toEqual([
        { _id: 'd1', type: 'document' },
        { _id: 'd2', type: 'document' },
        { _id: 'd3', type: 'document' }
      ])
      expect(result.totalDocuments).toBe(7)
    })
  })
})

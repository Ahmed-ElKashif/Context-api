import { ResourceCleanupService } from '../resource-cleanup.service'
import { FolderRepository } from '../../../features/folders/folder.repository'
import { DocumentRepository } from '../../../features/documents/document.repository'
import { ComparisonRecordModel } from '../../../features/comparison/comparison-record.model'
import { ComparisonMessageModel } from '../../../features/comparison/comparison-chat.model'
import { ChatMessageModel } from '../../../features/ai/models/chat.model'
import { User } from '../../../features/users/user.model'
import { configureCloudinary } from '../../../config/cloudinary'
import { ModelRegistry } from '../../../config/models.registry'

jest.mock('../../../features/folders/folder.repository')
jest.mock('../../../features/documents/document.repository')

jest.mock('../../../features/comparison/comparison-record.model', () => ({
  ComparisonRecordModel: {
    find: jest.fn().mockResolvedValue([]),
    deleteMany: jest.fn().mockResolvedValue({ deletedCount: 0 })
  }
}))

jest.mock('../../../features/comparison/comparison-chat.model', () => ({
  ComparisonMessageModel: {
    deleteMany: jest.fn().mockResolvedValue({ deletedCount: 0 })
  }
}))

jest.mock('../../../features/ai/models/chat.model', () => ({
  ChatMessageModel: {
    deleteMany: jest.fn().mockResolvedValue({ deletedCount: 0 })
  }
}))

jest.mock('../../../features/users/user.model', () => ({
  User: {
    updateOne: jest.fn().mockResolvedValue({ modifiedCount: 1 })
  }
}))

jest.mock('../../../config/cloudinary', () => ({
  configureCloudinary: jest.fn().mockReturnValue({
    uploader: {
      destroy: jest.fn().mockResolvedValue({ result: 'ok' })
    }
  })
}))

jest.mock('../../../config/models.registry', () => ({
  ModelRegistry: {
    embeddingService: {
      deleteDocumentChunks: jest.fn().mockResolvedValue(true)
    }
  }
}))

const mockCloudinary = configureCloudinary()

beforeEach(() => {
  jest.clearAllMocks()
  jest.spyOn(global, 'setImmediate').mockImplementation((cb: any, ...args: any[]) => {
    // Execute the async callback and attach a dummy catch to prevent unhandled rejections if it throws
    Promise.resolve(cb(...args)).catch(() => {});
    return {} as any;
  })
})

afterEach(() => {
  jest.restoreAllMocks()
})

describe('ResourceCleanupService', () => {
  describe('triggerDocumentCleanup()', () => {
    it('successfully cleans up all associated resources for provided documents', async () => {
      const docsToDelete = [
        { _id: 'd1', fileType: 'PDF', cloudinaryPublicId: 'pub1' },
        { _id: 'd2', fileType: 'Word', cloudinaryPublicId: 'pub2' }
      ]
      const folderIdsToDelete = ['f1', 'f2']

      ;(ComparisonRecordModel.find as jest.Mock).mockResolvedValueOnce([{ _id: 'comp1' }])

      // Fire the cleanup process
      ResourceCleanupService.triggerDocumentCleanup('user1', ['d1', 'd2'], [
        { publicId: 'pub1', resourceType: 'image' },
        { publicId: 'pub2', resourceType: 'raw' }
      ])

      // The mocked setImmediate executes synchronously, but since its callback is async, 
      // we need to await a microtick to let promises resolve
      await new Promise(resolve => process.nextTick(resolve))
      await new Promise(resolve => setTimeout(resolve, 0))

      // 1. Vector Database chunks should be deleted
      expect(ModelRegistry.embeddingService.deleteDocumentChunks).toHaveBeenCalledWith(['d1', 'd2'], 'user1')

      // 2. Cloudinary assets should be deleted
      expect(mockCloudinary.uploader.destroy).toHaveBeenCalledTimes(2)
      expect(mockCloudinary.uploader.destroy).toHaveBeenCalledWith('pub1', { resource_type: 'image' })
      expect(mockCloudinary.uploader.destroy).toHaveBeenCalledWith('pub2', { resource_type: 'raw' })



      // 4. Chat histories should be deleted
      expect(ChatMessageModel.deleteMany).toHaveBeenCalledWith({ documentId: { $in: ['d1', 'd2'] }, user: 'user1' })

      // 5. Comparisons should be deleted
      expect(ComparisonRecordModel.deleteMany).toHaveBeenCalledWith({ _id: { $in: ['comp1'] } })
      expect(ComparisonMessageModel.deleteMany).toHaveBeenCalledWith({
        user: 'user1',
        $or: [{ docIdA: { $in: ['d1', 'd2'] } }, { docIdB: { $in: ['d1', 'd2'] } }]
      })
    })

    it('bypasses folder deletion if folderIdsToDelete is empty', async () => {
      ResourceCleanupService.triggerDocumentCleanup('user1', [], [])
      await new Promise(resolve => process.nextTick(resolve))

      expect(FolderRepository.deleteMany).not.toHaveBeenCalled()
      expect(DocumentRepository.deleteMany).not.toHaveBeenCalled()
    })
  })
})

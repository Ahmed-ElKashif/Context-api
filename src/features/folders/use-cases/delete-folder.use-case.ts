import mongoose from 'mongoose'
import { FolderRepository } from '../folder.repository'
import { DocumentRepository } from '../../documents/document.repository'
import { ResourceCleanupService } from '../../../core/services/resource-cleanup.service'

const VALID_FILE_TYPES = [
  'Image',
  'PDF',
  'Word',
  'Excel',
  'TextSnippet'
] as const;
type FileType = typeof VALID_FILE_TYPES[number];

const getResourceType = (fileType: string): 'image' | 'raw' => {
  if (!VALID_FILE_TYPES.includes(fileType as FileType)) {
    console.warn(`[Cloudinary] Unknown fileType: "${fileType}" — defaulting to raw`);
    return 'raw';
  }
  return fileType === 'Image' || fileType === 'PDF' ? 'image' : 'raw'
}

export class DeleteFolderUseCase {
  static async execute(
    userId: string,
    folderId: string
  ): Promise<{ message?: string; error?: string; foldersDeleted?: number; documentsDeleted?: number }> {
    const rootFolder = await FolderRepository.findByIdAndUser(folderId, userId)
    if (!rootFolder) return { error: 'Folder not found.' }

    if (rootFolder.name.toLowerCase() === 'random files') {
      return { error: 'Cannot delete the system Random files folder.' }
    }

    const pathStr = rootFolder.path || rootFolder.name || '';
    const escapedPath = pathStr.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
    
    const foldersToDelete = await FolderRepository.findByFilter({
      user: userId,
      $or: [
        { _id: folderId },
        { path: { $regex: `^${escapedPath}/` } }
      ]
    })
    
    const folderIdsToDelete = foldersToDelete.map((f) => f._id)

    const documentsToDelete = await DocumentRepository.findByFilter({
      user: userId,
      folder: { $in: folderIdsToDelete }
    })

    const docIdsToDelete = documentsToDelete.map((doc) => doc._id.toString())
    const cloudinaryAssets = documentsToDelete
      .filter((doc) => doc.cloudinaryPublicId)
      .map((doc) => ({
        publicId: doc.cloudinaryPublicId as string,
        resourceType: getResourceType(doc.fileType) as 'image' | 'raw'
      }))
    
    const session = await mongoose.startSession()
    session.startTransaction()

    try {
      // 1. Delete all folders in the tree
      await FolderRepository.deleteMany({ _id: { $in: folderIdsToDelete } }, { session })
      
      // 2. Delete all documents within those folders from the database (BUG FIX)
      if (docIdsToDelete.length > 0) {
        await DocumentRepository.deleteMany({ _id: { $in: docIdsToDelete } }, { session })
      }

      await session.commitTransaction()
    } catch (error) {
      await session.abortTransaction()
      console.error('[DeleteFolderUseCase] Transaction failed during folder deletion:', error)
      return { error: 'Failed to delete folder and contents due to a database error.' }
    } finally {
      await session.endSession()
    }

    // 3. Trigger background cleanup for external resources (Cloudinary, Vector DB)
    ResourceCleanupService.triggerDocumentCleanup(userId, docIdsToDelete, cloudinaryAssets)

    return { 
      message: 'Folder and its contents deleted successfully.',
      foldersDeleted: folderIdsToDelete.length,
      documentsDeleted: docIdsToDelete.length
    }
  }
}

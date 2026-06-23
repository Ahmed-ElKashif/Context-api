import { DocumentRepository } from '../document.repository'
import { FolderRepository } from '../../folders/folder.repository'
import { User } from '../../users/user.model'
import { ResourceCleanupService } from '../../../core/services/resource-cleanup.service'
import { FolderCacheService } from '../../../core/services/folder-cache.service'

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
  return fileType === 'Image' || fileType === 'PDF' ? 'image' : 'raw';
}

export class DeleteDocumentUseCase {
  static async execute(userId: string, docId: string): Promise<boolean> {
    const document = await DocumentRepository.findByIdAndUser(docId, userId)
    if (!document) return false

    const folderId = document.folder ? document.folder.toString() : null

    const cloudinaryAssets = []
    if (document.cloudinaryPublicId) {
      const copiesExist = await DocumentRepository.countByFilter({ 
        _id: { $ne: docId }, 
        cloudinaryPublicId: document.cloudinaryPublicId 
      })
      
      if (copiesExist === 0) {
        cloudinaryAssets.push({
          publicId: document.cloudinaryPublicId,
          resourceType: getResourceType(document.fileType) as 'image' | 'raw'
        })
      }
    }

    await DocumentRepository.deleteByIdAndUser(docId, userId)

    ResourceCleanupService.triggerDocumentCleanup(userId, [docId], cloudinaryAssets)

    if (folderId) {
      const folder = await FolderRepository.updateById(folderId, { updatedAt: new Date() })
      
      if (folder && folder.name.toLowerCase().startsWith('random files')) {
        const remainingDocs = await DocumentRepository.countByFilter({ folder: folderId })
        const remainingFolders = await FolderRepository.countByFilter({ parentFolder: folderId })
        if (remainingDocs === 0 && remainingFolders === 0) {
          await FolderRepository.deleteById(folderId)
          FolderCacheService.invalidateUser(userId)
        }
      }
    }

    await User.updateOne(
      { _id: userId, lastActiveDocumentId: docId },
      { $unset: { lastActiveDocumentId: "" } }
    )

    return true
  }
}

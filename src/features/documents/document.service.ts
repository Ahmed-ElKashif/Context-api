import { IDocument } from './document.model'
import { DocumentRepository } from './document.repository'
import { FolderRepository } from '../folders/folder.repository'
import { User } from '../users/user.model'
import { AppError } from '../../core/errors/AppError'
import { ResourceCleanupService } from '../../core/services/resource-cleanup.service'
import { FolderCacheService } from '../../core/services/folder-cache.service'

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
  }
  return fileType === 'Image' || fileType === 'PDF' ? 'image' : 'raw';
}

export class DocumentService {

  static async getAll(
    userId: string,
    filters: any,
    skip: number,
    limit: number,
    sortBy: string,
    sortOrder: 1 | -1
  ): Promise<{ documents: IDocument[]; totalDocuments: number }> {
    const query: any = { user: userId }

    if (filters.tags) query.tags = { $in: filters.tags }
    if (filters.fileType) query.fileType = filters.fileType
    if (filters.cognitiveLoad) query.cognitiveLoad = filters.cognitiveLoad

    // AI Semantic Folder Filter
    if (filters.semanticPath) {
      const folderName = filters.semanticPath.replace(/^\/+|\/+$/g, '')
      const escapedFolder = folderName.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
      query.semanticPath = { $regex: `^/?${escapedFolder}(/|$)`, $options: 'i' }
    }

    // Physical Client Folder Filter
    if (filters.originalClientPath) {
      const folderName = filters.originalClientPath.replace(/^\/+|\/+$/g, '')
      const escapedFolder = folderName.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
      query.originalClientPath = { $regex: `^/?${escapedFolder}(/|$)`, $options: 'i' }
    }

    const sortObj = { [sortBy]: sortOrder }
    const documents = await DocumentRepository.findByFilter(query, sortObj, skip, limit, '-extractedText -__v')
    const totalDocuments = await DocumentRepository.countByFilter(query)

    return { documents, totalDocuments }
  }

  // 2. Search Text Indexes
  static async search(
    userId: string,
    q: string,
    skip: number,
    limit: number
  ): Promise<{ documents: IDocument[]; totalMatches: number }> {
    const searchQuery = {
      user: userId,
      $or: [
        { $text: { $search: q } },
        { title: { $regex: q, $options: 'i' } },
        { tags: { $regex: q, $options: 'i' } }
      ]
    }

    const sortObj = { score: { $meta: 'textScore' }, updatedAt: -1 }
    const documents = await DocumentRepository.searchText(searchQuery, sortObj, skip, limit, '-extractedText -__v')
    const totalMatches = await DocumentRepository.countByFilter(searchQuery)

    return { documents, totalMatches }
  }

  // 3. Update Single Document
  static async updateById(
    userId: string,
    docId: string,
    updateData: Partial<IDocument>
  ): Promise<IDocument | null> {
    const updatePayload: any = {}
    if (updateData.title !== undefined) updatePayload.title = updateData.title
    if (updateData.tags !== undefined) updatePayload.tags = updateData.tags
    if (updateData.cognitiveLoad !== undefined) updatePayload.cognitiveLoad = updateData.cognitiveLoad
    if (updateData.semanticPath !== undefined) updatePayload.semanticPath = updateData.semanticPath
    if (updateData.originalClientPath !== undefined) updatePayload.originalClientPath = updateData.originalClientPath

    if (Object.keys(updatePayload).length === 0) {
      return await DocumentRepository.findByIdAndUser(docId, userId)
    }

    const document = await DocumentRepository.updateByIdAndUser(docId, userId, updatePayload)
    if (!document) return null

    // 🛠️ THE FIX 2: Update the parent folder's timestamp when a document is edited!
    if (document.folder) {
      await FolderRepository.updateById(document.folder.toString(), { updatedAt: new Date() })
    }

    return document
  }

  // 4. Bulk Update Semantic Paths
  static async bulkUpdatePaths(userId: string, updates: { documentId: string; newPath: string }[]) {
    // 🛠️ Check if any of these documents are already organized
    const documentIds = updates.map((u) => u.documentId)
    const alreadyOrganizedDocs = await DocumentRepository.findByFilter({
      _id: { $in: documentIds },
      user: userId,
      isOrganized: true
    })

    if (alreadyOrganizedDocs.length > 0) {
      throw new AppError('One or more selected documents are already organized.', 400)
    }

    const bulkOps = updates.map((update) => ({
      updateOne: {
        filter: { _id: update.documentId, user: userId },
        update: { $set: { semanticPath: update.newPath, isOrganized: true } }
      }
    }))

    return await DocumentRepository.bulkWrite(bulkOps)
  }

  // 5. Delete Single Document + Cloudinary Asset
  static async deleteById(userId: string, docId: string): Promise<boolean> {
    const document = await DocumentRepository.findByIdAndUser(docId, userId)
    if (!document) return false

    // 🛠️ Store the folder ID before we delete the document
    const folderId = document.folder ? document.folder.toString() : null

    const cloudinaryAssets = []
    if (document.cloudinaryPublicId) {
      cloudinaryAssets.push({
        publicId: document.cloudinaryPublicId,
        resourceType: getResourceType(document.fileType) as 'image' | 'raw'
      })
    }

    await DocumentRepository.deleteByIdAndUser(docId, userId)

    ResourceCleanupService.triggerDocumentCleanup(userId, [docId], cloudinaryAssets)

    // 🛠️ THE FIX 3: Update the parent folder's timestamp when a document is deleted!
    if (folderId) {
      const folder = await FolderRepository.updateById(folderId, { updatedAt: new Date() })
      
      // 🗑️ CLEANUP: Auto-delete "Random Files" folders if they become empty
      if (folder && folder.name.toLowerCase().startsWith('random files')) {
        const remainingDocs = await DocumentRepository.countByFilter({ folder: folderId })
        const remainingFolders = await FolderRepository.countByFilter({ parentFolder: folderId })
        if (remainingDocs === 0 && remainingFolders === 0) {
          await FolderRepository.deleteById(folderId)
          FolderCacheService.invalidateUser(userId)
        }
      }
    }

    // 🛠️ THE FIX: Clear lastActiveDocumentId if it matches the deleted document
    await User.updateOne(
      { _id: userId, lastActiveDocumentId: docId },
      { $unset: { lastActiveDocumentId: "" } }
    )

    return true
  }

  // 6. Bulk Delete Documents + Cloudinary Assets
  static async bulkDelete(userId: string, ids: string[]) {
    const query = { _id: { $in: ids }, user: userId }
    const documents = await DocumentRepository.findByFilter(query)

    // 🛠️ Collect all unique folder IDs that these documents belong to
    const folderIdsToUpdate = [
      ...new Set(documents.map((doc) => doc.folder).filter((id) => id !== null))
    ]

    const cloudinaryAssets = documents
      .filter((doc) => doc.cloudinaryPublicId)
      .map((doc) => ({
        publicId: doc.cloudinaryPublicId!,
        resourceType: getResourceType(doc.fileType) as 'image' | 'raw'
      }))

    const result = await DocumentRepository.deleteMany(query)

    ResourceCleanupService.triggerDocumentCleanup(userId, ids, cloudinaryAssets)

    // 🛠️ THE FIX 4: Update timestamps for all affected folders at once!
    if (folderIdsToUpdate.length > 0) {
      await FolderRepository.updateMany(
        { _id: { $in: folderIdsToUpdate } },
        { updatedAt: new Date() }
      )
      
      // 🗑️ CLEANUP: Auto-delete "Random Files" folders if they become empty
      const affectedFolders = await FolderRepository.findByFilter({ _id: { $in: folderIdsToUpdate } })
      let cacheInvalidated = false
      for (const folder of affectedFolders) {
        if (folder.name.toLowerCase().startsWith('random files')) {
          const remainingDocs = await DocumentRepository.countByFilter({ folder: folder._id })
          const remainingFolders = await FolderRepository.countByFilter({ parentFolder: folder._id })
          if (remainingDocs === 0 && remainingFolders === 0) {
            await FolderRepository.deleteById(folder._id.toString())
            cacheInvalidated = true
          }
        }
      }
      if (cacheInvalidated) FolderCacheService.invalidateUser(userId)
    }

    // 🛠️ THE FIX: Clear lastActiveDocumentId if any of the deleted documents were active
    await User.updateOne(
      { _id: userId, lastActiveDocumentId: { $in: ids } },
      { $unset: { lastActiveDocumentId: "" } }
    )

    return result
  }

  // 7. Get Document by ID (Full payload)
  static async getById(userId: string, docId: string): Promise<IDocument | null> {
    return await DocumentRepository.findByIdAndUserWithFolder(docId, userId)
  }

  // 8. Get Cloudinary URL for serving a file
  // The controller can redirect to this URL or return it — no proxying needed.
  static async getFilePath(userId: string, docId: string): Promise<string | null> {
    const document = await DocumentRepository.findByIdAndUser(docId, userId)
    if (!document || !document.cloudinaryUrl) return null
    return document.cloudinaryUrl
  }

  // 9. Get document statuses
  static async getStatuses(userId: string, ids: string[]) {
    return await DocumentRepository.findByFilter(
      { _id: { $in: ids }, user: userId },
      undefined,
      undefined,
      undefined,
      '_id title aiStatus tags cognitiveLoad summary'
    )
  }

}

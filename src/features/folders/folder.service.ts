import mongoose from 'mongoose'
import { IFolder } from './folder.model'
import { FolderRepository } from './folder.repository'
import { DocumentRepository } from '../documents/document.repository'
import { ResourceCleanupService } from '../../core/services/resource-cleanup.service'

const VALID_FILE_TYPES = ['Image', 'PDF', 'Word', 'Excel', 'TextSnippet'] as const
type FileType = (typeof VALID_FILE_TYPES)[number]

const getResourceType = (fileType: string): 'image' | 'raw' => {
  if (!VALID_FILE_TYPES.includes(fileType as FileType)) {
    console.warn(`[Cloudinary] Unknown fileType: "${fileType}" — defaulting to raw`)
  }
  return fileType === 'Image' || fileType === 'PDF' ? 'image' : 'raw'
}

export class FolderService {
  // 1. Create a Folder
  static async createFolder(
    userId: string,
    name: string,
    parentFolderId?: string
  ): Promise<{ folder?: IFolder; error?: string }> {
    let finalName = name

    // Prevent overriding the system reserved "Random Files"
    if (finalName.trim().toLowerCase() === 'random files') {
      let counter = 1
      finalName = `Random Files(${counter})`
      let collision = await FolderRepository.findByNameAndParent(finalName, userId, parentFolderId || null)
      while (collision) {
        counter++
        finalName = `Random Files(${counter})`
        collision = await FolderRepository.findByNameAndParent(finalName, userId, parentFolderId || null)
      }
    } else {
      const collision = await FolderRepository.findByNameAndParent(finalName, userId, parentFolderId || null)
      if (collision) return { error: 'Folder name already exists in this destination.' }
    }

    let parentPath = ''
    if (parentFolderId) {
      const parent = await FolderRepository.findByIdAndUser(parentFolderId, userId)
      if (!parent) return { error: 'Parent folder not found.' }
      parentPath = parent.path
    }

    const folderPath = parentPath ? `${parentPath}/${finalName}` : finalName

    const folder = await FolderRepository.create({
      name: finalName,
      path: folderPath,
      parentFolder: parentFolderId as any || null,
      user: userId as any
    })

    return { folder }
  }

  // 2. Get Folder Contents
  static async getContents(
    userId: string,
    folderId: string | null,
    skip: number,
    limit: number,
    search?: string,
    tags?: string,
    sortBy: string = 'updatedAt',
    sortOrder: number = -1
  ): Promise<any> {
    const isRoot = !folderId
    const targetFolderId = isRoot ? null : folderId

    let currentFolder = null
    let breadcrumbs: Array<{ id: string; name: string }> = []

    if (!isRoot) {
      currentFolder = await FolderRepository.findByIdAndUser(targetFolderId as string, userId)
      if (!currentFolder) {
        throw new Error('Folder not found')
      }

      const pathParts = currentFolder.path ? currentFolder.path.split('/') : [currentFolder.name]
      let currentPath = ''
      
      for (const part of pathParts) {
        currentPath = currentPath ? `${currentPath}/${part}` : part
        const breadcrumbFolder = await FolderRepository.findByPathAndUser(currentPath, userId)
        if (breadcrumbFolder) {
          breadcrumbs.push({ id: breadcrumbFolder._id.toString(), name: breadcrumbFolder.name })
        }
      }
    }

    const folderFilter: any = { user: userId, parentFolder: targetFolderId }
    const docFilter: any = { user: userId, folder: targetFolderId }

    if (search) {
      const regex = new RegExp(search, 'i')
      folderFilter.name = regex
      docFilter.title = regex
    }

    if (tags) {
      const tagsArray = tags.split(',').map((t) => t.trim())
      if (tagsArray.length > 0) {
        docFilter.tags = { $in: tagsArray }
      }
    }

    const sortObject: any = { [sortBy]: sortOrder }

    const [folders, documents, totalFolders, totalDocs] = await Promise.all([
      FolderRepository.findByFilter(folderFilter, sortObject, skip, limit),
      DocumentRepository.findByFilter(docFilter, sortObject, skip, limit),
      FolderRepository.countByFilter(folderFilter),
      DocumentRepository.countByFilter(docFilter)
    ])

    const foldersWithCounts = await Promise.all(
      folders.map(async (f) => {
        const docCount = await DocumentRepository.countByFilter({ folder: f._id })
        const folderCount = await FolderRepository.countByFilter({ parentFolder: f._id })
        return { ...f, itemCount: docCount + folderCount, type: 'folder' }
      })
    )

    const combined = [
      ...foldersWithCounts,
      ...documents.map(d => ({ ...d, type: 'document' }))
    ].sort((a: any, b: any) => {
      const valA = a[sortBy]
      const valB = b[sortBy]
      if (valA < valB) return sortOrder === 1 ? -1 : 1
      if (valA > valB) return sortOrder === 1 ? 1 : -1
      return 0
    }).slice(0, limit)

    return {
      currentFolder,
      breadcrumbs,
      folders: combined.filter(c => c.type === 'folder'),
      documents: combined.filter(c => c.type === 'document'),
      totalDocuments: totalFolders + totalDocs
    }
  }

  // 3. Rename a Folder
  static async renameFolder(
    userId: string,
    folderId: string,
    newName: string
  ): Promise<{ folder?: IFolder; error?: string }> {
    const folder = await FolderRepository.findByIdAndUser(folderId, userId)
    if (!folder) return { error: 'Folder not found.' }
    
    if (folder.isAIGenerated || folder.name.toLowerCase().startsWith('random files')) {
      return { error: 'System and AI generated folders cannot be renamed.' }
    }

    let finalNewName = newName
    const parentFolderIdStr = folder.parentFolder ? folder.parentFolder.toString() : null

    if (finalNewName.trim().toLowerCase() === 'random files') {
      let counter = 1
      finalNewName = `Random Files(${counter})`
      let collision = await FolderRepository.findByNameAndParent(finalNewName, userId, parentFolderIdStr)
      while (collision && collision._id.toString() !== folderId) {
        counter++
        finalNewName = `Random Files(${counter})`
        collision = await FolderRepository.findByNameAndParent(finalNewName, userId, parentFolderIdStr)
      }
    } else {
      const collision = await FolderRepository.findByNameAndParent(finalNewName, userId, parentFolderIdStr)
      if (collision) return { error: 'Name already in use in this destination.' }
    }

    const oldName = folder.name
    const oldPath = folder.path
    
    // Create new path
    const pathParts = oldPath.split('/')
    pathParts[pathParts.length - 1] = finalNewName
    const newPath = pathParts.join('/')

    const updatedFolder = await FolderRepository.updateById(folderId, {
      name: finalNewName,
      path: newPath,
      updatedAt: new Date()
    })

    if (!updatedFolder) {
        return { error: 'Folder update failed.' }
    }

    // Cascade update descendant folder paths
    const escapedOldPath = oldPath.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
    const descendantFolders = await FolderRepository.findByFilter({
      user: userId,
      path: { $regex: `^${escapedOldPath}/` }
    })

    if (descendantFolders.length > 0) {
      const bulkOps = descendantFolders.map((child) => {
        // Only replace the leading portion of the path
        const relativeChildPath = child.path.substring(oldPath.length)
        const childNewPath = newPath + relativeChildPath
        return {
          updateOne: {
            filter: { _id: child._id },
            update: { $set: { path: childNewPath } }
          }
        }
      })
      await FolderRepository.bulkWrite(bulkOps)
    }

    return { folder: updatedFolder }
  }

  // 4. Get Folder Tree (for sidebar navigation)
  static async getTree(userId: string): Promise<IFolder[]> {
    return FolderRepository.findByFilter({ user: userId }, { name: 1 })
  }

  // 5. Delete a Folder and all its contents
  static async deleteFolderWithContents(
    userId: string,
    folderId: string
  ): Promise<{ message?: string; error?: string; foldersDeleted?: number; documentsDeleted?: number }> {
    const rootFolder = await FolderRepository.findByIdAndUser(folderId, userId)
    if (!rootFolder) return { error: 'Folder not found.' }

    if (rootFolder.name === 'Random files') {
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
      console.error('[FolderService] Transaction failed during folder deletion:', error)
      return { error: 'Failed to delete folder and contents due to a database error.' }
    } finally {
      await session.endSession()
    }

    // 3. Trigger background cleanup for external resources (Cloudinary, Vector DB)
    ResourceCleanupService.triggerDocumentCleanup(userId, docIdsToDelete, cloudinaryAssets)

    return { 
      message: 'Folder and all contents deleted successfully.',
      foldersDeleted: foldersToDelete.length,
      documentsDeleted: documentsToDelete.length
    }
  }
}

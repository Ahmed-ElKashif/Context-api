import { IDocument } from '../../features/documents/document.model'
import { IFolder } from '../../features/folders/folder.model'
import { DocumentRepository } from '../../features/documents/document.repository'
import { FolderRepository } from '../../features/folders/folder.repository'
import { ChunkModel } from '../../features/documents/chunk.model'
import { ChatMessageModel } from '../../features/ai/models/chat.model'

export class ResourceCopyService {
  /**
   * Deep copy a single document, including its chunks and chat history.
   */
  static async copyDocument(
    userId: string,
    docId: string,
    targetFolderId: string | null,
    preserveName: boolean = false
  ): Promise<{ document?: IDocument; error?: string }> {
    const originalDoc = await DocumentRepository.findByIdAndUser(docId, userId)
    if (!originalDoc) return { error: 'Original document not found.' }

    // Handle collision for the new title (e.g. "Copy of Title")
    let newTitle = preserveName ? originalDoc.title : `Copy of ${originalDoc.title}`
    let counter = 1
    let escapedTitle = newTitle.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
    let collision = await DocumentRepository.findByFilter({
      title: { $regex: new RegExp(`^${escapedTitle}$`, 'i') },
      user: userId,
      folder: targetFolderId
    })
    
    while (collision.length > 0) {
      newTitle = preserveName 
        ? `${originalDoc.title} (${counter})`
        : `Copy of ${originalDoc.title} (${counter + 1})`
      escapedTitle = newTitle.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
      collision = await DocumentRepository.findByFilter({
        title: { $regex: new RegExp(`^${escapedTitle}$`, 'i') },
        user: userId,
        folder: targetFolderId
      })
      counter++
    }

    // Create a lean copy of the original document, removing specific identifiers
    const originalDocObj = (originalDoc as any).toObject ? (originalDoc as any).toObject() : originalDoc;
    const { _id, createdAt, updatedAt, __v, ...docData } = originalDocObj

    const newDocData = {
      ...docData,
      title: newTitle,
      folder: targetFolderId,
      isOrganized: false,
      isUnread: true,
      semanticPath: null
    }

    const newDoc = await DocumentRepository.create(newDocData)

    // Deep Copy chunks
    const chunks = await ChunkModel.find({ documentId: originalDoc._id }).lean()
    if (chunks.length > 0) {
      const newChunks = chunks.map((chunk: any) => {
        const { _id, ...chunkData } = chunk
        return {
          ...chunkData,
          documentId: newDoc._id
        }
      })
      await ChunkModel.insertMany(newChunks)
    }

    // Deep Copy chat history
    const chats = await ChatMessageModel.find({ documentId: originalDoc._id }).lean()
    if (chats.length > 0) {
      const newChats = chats.map((chat: any) => {
        const { _id, createdAt, updatedAt, ...chatData } = chat
        return {
          ...chatData,
          documentId: newDoc._id
        }
      })
      await ChatMessageModel.insertMany(newChats)
    }

    if (targetFolderId) {
      await FolderRepository.updateById(targetFolderId, { updatedAt: new Date() })
    }

    return { document: newDoc }
  }

  /**
   * Recursively deep-copy an entire folder tree, including all nested documents.
   */
  static async copyFolder(
    userId: string,
    folderId: string,
    targetParentFolderId: string | null
  ): Promise<{ folder?: IFolder; error?: string }> {
    const originalFolder = await FolderRepository.findByIdAndUser(folderId, userId)
    if (!originalFolder) return { error: 'Folder not found.' }

    if (originalFolder.isAIGenerated || originalFolder.name.toLowerCase().startsWith('random files')) {
      return { error: 'System and AI generated folders cannot be copied.' }
    }

    let targetParentPath = ''
    if (targetParentFolderId) {
      const targetParent = await FolderRepository.findByIdAndUser(targetParentFolderId, userId)
      if (!targetParent) return { error: 'Target destination folder not found.' }
      
      // Guard: Cannot copy a folder into any of its own descendants
      if (targetParent.path.startsWith(originalFolder.path + '/')) {
         return { error: 'Cannot copy a folder into its own sub-folder.' }
      }
      targetParentPath = targetParent.path
    }

    // Handle collision for the root copied folder
    let newName = `Copy of ${originalFolder.name}`
    let counter = 1
    let collision = await FolderRepository.findByNameAndParent(newName, userId, targetParentFolderId)
    
    while (collision) {
      newName = `Copy of ${originalFolder.name} (${counter + 1})`
      collision = await FolderRepository.findByNameAndParent(newName, userId, targetParentFolderId)
      counter++
    }

    const newRootPath = targetParentPath ? `${targetParentPath}/${newName}` : newName

    // Create the root cloned folder
    const newRootFolder = await FolderRepository.create({
      name: newName,
      path: newRootPath,
      parentFolder: targetParentFolderId as any,
      user: userId as any,
      color: originalFolder.color || 'yellow'
    })

    // Recursive helper to deeply copy folders and their documents
    const copyRecursive = async (sourcePath: string, destParentId: string, destParentPath: string) => {
      // Find all immediate child folders of the source path
      const escapedSourcePath = sourcePath.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
      const allDescendants = await FolderRepository.findByFilter({
        user: userId,
        path: { $regex: `^${escapedSourcePath}/` }
      })
      
      // Sort descendants by path length to ensure parents are created before children
      allDescendants.sort((a, b) => a.path.length - b.path.length)

      // Map of old ID -> new ID
      const folderMap = new Map<string, string>()
      folderMap.set(folderId, destParentId) // root mapping

      for (const descendant of allDescendants) {
        const parentId = descendant.parentFolder ? descendant.parentFolder.toString() : null
        const newParentId = folderMap.get(parentId as string) || destParentId

        const newParentFolder = await FolderRepository.findByIdAndUser(newParentId, userId)
        const currentParentPath = newParentFolder ? newParentFolder.path : destParentPath
        
        const childNewPath = currentParentPath ? `${currentParentPath}/${descendant.name}` : descendant.name

        const newChild = await FolderRepository.create({
          name: descendant.name,
          path: childNewPath,
          parentFolder: newParentId as any,
          user: userId as any,
          color: descendant.color || 'yellow'
        })
        
        folderMap.set(descendant._id.toString(), newChild._id.toString())
      }

      // Now copy all documents in all these folders
      const oldFolderIds = [folderId, ...allDescendants.map(f => f._id.toString())]
      for (const oldFId of oldFolderIds) {
        const docsInFolder = await DocumentRepository.findByFilter({ folder: oldFId, user: userId })
        const targetFId = folderMap.get(oldFId)
        
        if (targetFId && docsInFolder.length > 0) {
          for (const doc of docsInFolder) {
            // preserveName = true because they are inside a new folder structure
            await ResourceCopyService.copyDocument(userId, doc._id.toString(), targetFId, true)
          }
        }
      }
    }

    await copyRecursive(originalFolder.path, newRootFolder._id.toString(), newRootPath)

    return { folder: newRootFolder }
  }
}

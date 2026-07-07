import { IFolder } from '../folder.model'
import { FolderRepository } from '../folder.repository'

export class MoveFolderUseCase {
  static async execute(
    userId: string,
    folderId: string,
    targetParentFolderId: string | null
  ): Promise<{ folder?: IFolder; error?: string }> {
    const folderToMove = await FolderRepository.findByIdAndUser(folderId, userId)
    if (!folderToMove) return { error: 'Folder not found.' }

    // Prevent moving the system reserved folder
    if (folderToMove.name.toLowerCase() === 'random files') {
      return { error: 'The system "Random files" folder cannot be moved.' }
    }

    const currentParentId = folderToMove.parentFolder ? folderToMove.parentFolder.toString() : null
    const newParentId = targetParentFolderId ? targetParentFolderId : null
    
    if (currentParentId === newParentId) {
      return { folder: folderToMove } // No-op
    }

    if (targetParentFolderId === folderId) {
      return { error: 'Cannot move a folder into itself.' }
    }

    let targetParentPath = ''
    if (targetParentFolderId) {
      const targetParent = await FolderRepository.findByIdAndUser(targetParentFolderId, userId)
      if (!targetParent) return { error: 'Target destination folder not found.' }
      
      // Guard: Cannot move a folder into any of its own descendants
      if (targetParent.path.startsWith(folderToMove.path + '/')) {
         return { error: 'Cannot move a folder into its own sub-folder.' }
      }
      
      targetParentPath = targetParent.path
    }

    // Check for naming collision at the destination
    const collision = await FolderRepository.findByNameAndParent(folderToMove.name, userId, targetParentFolderId)
    if (collision) {
      return { error: 'A folder with this name already exists in the destination.' }
    }

    const oldPath = folderToMove.path
    const newPath = targetParentPath ? `${targetParentPath}/${folderToMove.name}` : folderToMove.name

    const updatedFolder = await FolderRepository.updateById(folderId, {
      parentFolder: targetParentFolderId as any,
      path: newPath,
      isAIGenerated: false,
      updatedAt: new Date()
    })

    if (!updatedFolder) {
      return { error: 'Folder move failed.' }
    }

    // Cascade update descendant folder paths
    const escapedOldPath = oldPath.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
    const descendantFolders = await FolderRepository.findByFilter({
      user: userId,
      path: { $regex: `^${escapedOldPath}/` }
    })

    if (descendantFolders.length > 0) {
      const bulkOps = descendantFolders.map((child) => {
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
}

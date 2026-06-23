import { IFolder } from '../folder.model'
import { FolderRepository } from '../folder.repository'

export class UpdateFolderUseCase {
  static async execute(
    userId: string,
    folderId: string,
    updateData: Partial<IFolder>
  ): Promise<{ folder?: IFolder; error?: string }> {
    const folder = await FolderRepository.findByIdAndUser(folderId, userId)
    if (!folder) return { error: 'Folder not found.' }
    
    if (folder.isAIGenerated || folder.name.toLowerCase().startsWith('random files')) {
      return { error: 'System and AI generated folders cannot be renamed.' }
    }

    // If only color is updated, update it and return early
    if (updateData.color && !updateData.name) {
      const updatedFolder = await FolderRepository.updateById(folderId, { 
        color: updateData.color,
        updatedAt: new Date()
      })
      return { folder: updatedFolder || undefined }
    }

    if (!updateData.name) {
      return { folder } // No changes requested
    }

    let finalNewName = updateData.name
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
      if (collision && collision._id.toString() !== folderId) {
        return { error: 'Name already in use in this destination.' }
      }
    }

    const oldName = folder.name
    const oldPath = folder.path
    
    // Create new path
    const pathParts = oldPath.split('/')
    pathParts[pathParts.length - 1] = finalNewName
    const newPath = pathParts.join('/')

    const payload: any = {
      name: finalNewName,
      path: newPath,
      updatedAt: new Date()
    }
    if (updateData.color) payload.color = updateData.color

    const updatedFolder = await FolderRepository.updateById(folderId, payload)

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
}

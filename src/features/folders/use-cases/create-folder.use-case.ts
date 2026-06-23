import { IFolder } from '../folder.model'
import { FolderRepository } from '../folder.repository'

export class CreateFolderUseCase {
  static async execute(
    userId: string,
    name: string,
    parentFolderId?: string,
    color?: string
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

    const payload: any = {
      name: finalName,
      path: folderPath,
      parentFolder: parentFolderId as any || null,
      user: userId as any
    }
    if (color) payload.color = color

    const folder = await FolderRepository.create(payload)

    return { folder }
  }
}

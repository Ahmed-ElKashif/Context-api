import { IFolder } from './folder.model'
import { CreateFolderUseCase } from './use-cases/create-folder.use-case'
import { GetFolderContentsUseCase } from './use-cases/get-folder-contents.use-case'
import { GetFolderTreeUseCase } from './use-cases/get-folder-tree.use-case'
import { UpdateFolderUseCase } from './use-cases/update-folder.use-case'
import { MoveFolderUseCase } from './use-cases/move-folder.use-case'
import { DeleteFolderUseCase } from './use-cases/delete-folder.use-case'

export class FolderService {
  static createFolder(
    userId: string,
    name: string,
    parentFolderId?: string,
    color?: string
  ): Promise<{ folder?: IFolder; error?: string }> {
    return CreateFolderUseCase.execute(userId, name, parentFolderId, color)
  }

  static getContents(
    userId: string,
    folderId: string | null,
    skip: number,
    limit: number,
    search?: string,
    tags?: string,
    sortBy: string = 'updatedAt',
    sortOrder: number = -1
  ): Promise<any> {
    return GetFolderContentsUseCase.execute(userId, folderId, skip, limit, search, tags, sortBy, sortOrder)
  }

  static getTree(userId: string): Promise<IFolder[]> {
    return GetFolderTreeUseCase.execute(userId)
  }

  static updateFolder(
    userId: string,
    folderId: string,
    updateData: Partial<IFolder>
  ): Promise<{ folder?: IFolder; error?: string }> {
    return UpdateFolderUseCase.execute(userId, folderId, updateData)
  }

  static moveFolder(
    userId: string,
    folderId: string,
    targetParentFolderId: string | null
  ): Promise<{ folder?: IFolder; error?: string }> {
    return MoveFolderUseCase.execute(userId, folderId, targetParentFolderId)
  }

  static deleteFolderWithContents(
    userId: string,
    folderId: string
  ): Promise<{ message?: string; error?: string; foldersDeleted?: number; documentsDeleted?: number }> {
    return DeleteFolderUseCase.execute(userId, folderId)
  }
}

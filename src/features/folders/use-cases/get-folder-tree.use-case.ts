import { IFolder } from '../folder.model'
import { FolderRepository } from '../folder.repository'

export class GetFolderTreeUseCase {
  static async execute(userId: string): Promise<IFolder[]> {
    return FolderRepository.findByFilter({ user: userId }, { name: 1 })
  }
}

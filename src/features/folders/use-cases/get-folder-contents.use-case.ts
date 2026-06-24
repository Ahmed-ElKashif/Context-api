import { DocumentRepository } from '../../documents/document.repository'
import { FolderRepository } from '../folder.repository'

import { AppError } from '../../../core/errors/AppError'

export class GetFolderContentsUseCase {
  static async execute(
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
        throw new AppError('Folder not found', 404)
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

    const folderFilter: any = { user: userId }
    const docFilter: any = { user: userId }

    const isSearchMode = !!search || !!tags

    if (isSearchMode) {
      if (search) {
        const regex = new RegExp(search, 'i')
        folderFilter.name = regex
        docFilter.title = regex
      }

      if (tags) {
        const tagsArray = tags.split(',').map((t) => t.trim())
        if (tagsArray.length > 0) {
          docFilter.tags = { $in: tagsArray }
          // Folders don't have tags, so we shouldn't return any folders when filtering by tag.
          folderFilter._id = null
        }
      }

      if (!isRoot && currentFolder) {
         const escapedPath = currentFolder.path.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
         const pathRegex = new RegExp(`^${escapedPath}/`, 'i')
         const descendantFolders = await FolderRepository.findByFilter({ user: userId, path: pathRegex })
         const descendantFolderIds = descendantFolders.map((f: any) => f._id)
         
         docFilter.folder = { $in: [currentFolder._id, ...descendantFolderIds] }
         if (folderFilter._id !== null) {
           folderFilter._id = { $in: descendantFolderIds }
         }
      }
    } else {
      folderFilter.parentFolder = targetFolderId
      docFilter.folder = targetFolderId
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
}

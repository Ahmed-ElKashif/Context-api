import { Request, Response, NextFunction } from 'express'
import { FolderService } from '../../folder.service'
import { AppError } from '../../../../core/errors/AppError'
import { FolderCacheService } from '../../../../core/services/folder-cache.service'

export const getFolderContents = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const userId = req.user?._id?.toString() || (req as any).user?.id
    if (!userId) return next(new AppError('Unauthorized', 401))

    const folderId = req.params.folderId as string

    const isRoot = !folderId || folderId === 'root'
    const targetFolderId = isRoot ? null : folderId

    const page = parseInt(req.query.page as string, 10) || 1
    const limit = parseInt(req.query.limit as string, 10) || 50
    const skip = (page - 1) * limit

    const search = req.query.search as string
    const tags = req.query.tags as string

    const sortBy = (req.query.sortBy as string) || 'updatedAt'
    const rawSortOrder = String(req.query.sortOrder).toLowerCase()
    const sortOrder = rawSortOrder === 'asc' || rawSortOrder === '1' ? 1 : -1
    
    const cacheKey = `${userId}:${folderId || 'root'}:${page}:${limit}:${sortBy}:${sortOrder}:${search || ''}:${tags || ''}`
    const cachedData = FolderCacheService.get(cacheKey)
    if (cachedData) {
      res.status(200).json({
        success: true,
        pagination: {
          currentPage: page,
          totalPages: Math.ceil(cachedData.totalDocuments / limit),
          totalItems: cachedData.totalDocuments,
          limit
        },
        data: {
          currentFolder: cachedData.currentFolder,
          breadcrumbs: cachedData.breadcrumbs,
          folders: cachedData.folders,
          documents: cachedData.documents
        }
      })
      return
    }

    const result = await FolderService.getContents(
      userId,
      targetFolderId,
      skip,
      limit,
      search,
      tags,
      sortBy,
      sortOrder
    )
    
    FolderCacheService.set(cacheKey, result)

    res.status(200).json({
      success: true,
      pagination: {
        currentPage: page,
        totalPages: Math.ceil(result.totalDocuments / limit),
        totalItems: result.totalDocuments,
        limit
      },
      data: {
        currentFolder: result.currentFolder,
        breadcrumbs: result.breadcrumbs,
        folders: result.folders,
        documents: result.documents
      }
    })
  } catch (error) {
    next(error)
  }
}

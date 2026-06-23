import { Request, Response, NextFunction } from 'express'
import { AppError } from '../../../../core/errors/AppError'
import { DocumentService } from '../../document.service'
import { FolderCacheService } from '../../../../core/services/folder-cache.service'

// @route   DELETE /api/documents/bulk
export const bulkDeleteDocuments = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const userId = req.user?._id?.toString()
    if (!userId) return next(new AppError('Unauthorized', 401))

    const { documentIds } = req.body

    const result = await DocumentService.bulkDelete(userId, documentIds)

    FolderCacheService.invalidateUser(userId)

    res.status(200).json({
      success: true,
      message: `${result.deletedCount} documents deleted successfully`
    })
  } catch (error) {
    next(error)
  }
}

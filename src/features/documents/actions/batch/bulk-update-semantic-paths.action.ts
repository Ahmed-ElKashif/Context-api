import { Request, Response, NextFunction } from 'express'
import { AppError } from '../../../../core/errors/AppError'
import { DocumentService } from '../../document.service'
import { FolderCacheService } from '../../../../core/services/folder-cache.service'

// @route   PUT /api/documents/bulk/semantic-paths
export const bulkUpdateSemanticPaths = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const userId = req.user?._id?.toString()
    if (!userId) return next(new AppError('Unauthorized', 401))

    const { updates, force } = req.body

    const result = await DocumentService.bulkUpdatePaths(userId, updates, force)
    
    FolderCacheService.invalidateUser(userId)

    res.status(200).json({
      success: true,
      message: `${result.modifiedCount} documents successfully routed to semantic folders.`
    })
  } catch (error) {
    next(error)
  }
}

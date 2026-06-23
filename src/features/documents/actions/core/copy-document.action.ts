import { Request, Response, NextFunction } from 'express'
import { AppError } from '../../../../core/errors/AppError'
import { ResourceCopyService } from '../../../../core/services/resource-copy.service'
import { FolderCacheService } from '../../../../core/services/folder-cache.service'

// @route   POST /api/documents/:id/copy
export const copyDocument = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const userId = req.user?._id?.toString()
    if (!userId) return next(new AppError('Unauthorized', 401))

    const id = req.params?.id
    if (typeof id !== 'string') {
      return next(new AppError('Invalid document ID', 400))
    }

    const { targetFolderId } = req.body

    const result = await ResourceCopyService.copyDocument(userId, id, targetFolderId || null)

    if (result.error) {
      return next(new AppError(result.error, 404))
    }

    FolderCacheService.invalidateUser(userId)

    res.status(201).json({ success: true, data: result.document })
  } catch (error) {
    next(error)
  }
}

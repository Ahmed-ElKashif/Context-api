import { Request, Response, NextFunction } from 'express'
import { ResourceCopyService } from '../../../../core/services/resource-copy.service'
import { AppError } from '../../../../core/errors/AppError'
import { FolderCacheService } from '../../../../core/services/folder-cache.service'

export const copyFolder = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const userId = req.user?._id?.toString() || (req as any).user?.id
    if (!userId) return next(new AppError('Unauthorized', 401))

    const id = req.params.id as string
    const { targetParentFolderId } = req.body

    if (!id) {
      return next(new AppError('Folder ID is required', 400))
    }

    const result = await ResourceCopyService.copyFolder(userId, id, targetParentFolderId || null)

    if (result.error) {
      const status = result.error === 'Folder not found.' ? 404 : 400
      res.status(status).json({ success: false, error: result.error })
      return
    }

    FolderCacheService.invalidateUser(userId)

    res.status(201).json({ success: true, data: result.folder })
  } catch (error) {
    next(error)
  }
}

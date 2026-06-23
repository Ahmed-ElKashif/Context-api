import { Request, Response, NextFunction } from 'express'
import { FolderService } from '../../folder.service'
import { AppError } from '../../../../core/errors/AppError'
import { FolderCacheService } from '../../../../core/services/folder-cache.service'

export const createFolder = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const userId = req.user?._id?.toString() || (req as any).user?.id
    if (!userId) return next(new AppError('Unauthorized', 401))

    const { name, parentFolder, color } = req.body

    const result = await FolderService.createFolder(userId, name, parentFolder, color)

    if (result.error) {
      res.status(400).json({ success: false, error: result.error })
      return
    }
    
    FolderCacheService.invalidateUser(userId)

    res.status(201).json({ success: true, data: result.folder })
  } catch (error) {
    next(error)
  }
}

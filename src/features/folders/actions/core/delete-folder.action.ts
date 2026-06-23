import { Request, Response, NextFunction } from 'express'
import { FolderService } from '../../folder.service'
import { AppError } from '../../../../core/errors/AppError'
import { FolderCacheService } from '../../../../core/services/folder-cache.service'

export const deleteFolder = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const userId = req.user?._id?.toString() || (req as any).user?.id
    if (!userId) return next(new AppError('Unauthorized', 401))

    const id = req.params.id as string

    if (!id) {
      return next(new AppError('Folder ID is required', 400))
    }

    const result = await FolderService.deleteFolderWithContents(userId, id)

    if (result.error) {
      res.status(404).json({ success: false, error: result.error })
      return
    }

    FolderCacheService.invalidateUser(userId)

    const foldersNuked = result.foldersDeleted ?? 1
    const filesNuked = result.documentsDeleted ?? 0

    res.status(200).json({
      success: true,
      message: `Nuked! Deleted folder, ${foldersNuked - 1} sub-folders, and ${filesNuked} files.`
    })
  } catch (error) {
    next(error)
  }
}

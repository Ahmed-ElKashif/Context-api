import { Request, Response, NextFunction } from 'express'
import { FolderService } from '../../folder.service'
import { AppError } from '../../../../core/errors/AppError'

export const getFolderTree = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const userId = req.user?._id?.toString() || (req as any).user?.id
    if (!userId) return next(new AppError('Unauthorized', 401))

    const allFolders = await FolderService.getTree(userId)

    res.status(200).json({ success: true, data: allFolders })
  } catch (error) {
    next(error)
  }
}

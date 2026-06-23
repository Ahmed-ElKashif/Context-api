import { Request, Response, NextFunction } from 'express'
import { AppError } from '../../../../core/errors/AppError'
import { DocumentService } from '../../document.service'
import { FolderCacheService } from '../../../../core/services/folder-cache.service'

// @route   DELETE /api/documents/:id
export const deleteDocument = async (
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

    const deleted = await DocumentService.deleteById(userId, id)

    if (!deleted) {
      return next(new AppError('Document not found or unauthorized', 404))
    }
    
    FolderCacheService.invalidateUser(userId)

    res.status(200).json({ success: true, message: 'Document deleted successfully' })
  } catch (error) {
    next(error)
  }
}

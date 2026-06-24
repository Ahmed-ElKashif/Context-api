import { Request, Response, NextFunction } from 'express'
import { AppError } from '../../../../core/errors/AppError'
import { DocumentService } from '../../document.service'
import { FolderCacheService } from '../../../../core/services/folder-cache.service'

// @route   PUT /api/documents/:id
export const updateDocument = async (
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

    const { title, tags, summary, cognitiveLoad, folder } = req.body

    const safeUpdates: any = Object.fromEntries(
      Object.entries({ title, tags, summary, cognitiveLoad, folder }).filter(
        ([_, value]) => value !== undefined
      )
    )

    if (Object.keys(safeUpdates).length === 0) {
      return next(new AppError('No valid fields provided for update', 400))
    }

    // 🛠️ THE FIX: If the folder is being explicitly changed, reset isOrganized to false.
    // The user has taken manual control over the document's location.
    if ('folder' in safeUpdates) {
      const existingDoc = await DocumentService.getById(userId, id)
      if (existingDoc && existingDoc.isOrganized) {
        // Only reset if it's actually moving (or if it's being explicitly set by user)
        const currentFolderId = existingDoc.folder?.toString() || null
        const newFolderId = safeUpdates.folder || null
        if (currentFolderId !== newFolderId) {
          safeUpdates.isOrganized = false
          safeUpdates.semanticPath = '/' // Reset semantic path to root as it's no longer AI-managed
        }
      }
    }

    const document = await DocumentService.updateById(userId, id, safeUpdates)

    if (!document) {
      return next(new AppError('Document not found or unauthorized', 404))
    }
    
    FolderCacheService.invalidateUser(userId)

    res.status(200).json({ success: true, data: document })
  } catch (error) {
    next(error)
  }
}

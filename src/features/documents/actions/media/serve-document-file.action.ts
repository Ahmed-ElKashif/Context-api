import { Request, Response, NextFunction } from 'express'
import { AppError } from '../../../../core/errors/AppError'
import { DocumentService } from '../../document.service'

// @route   GET /api/documents/:id/file
export const serveDocumentFile = async (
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

    const document = await DocumentService.getById(userId, id)

    if (!document) {
      return next(new AppError('Document not found or unauthorized', 404))
    }

    if (document.fileType === 'TextSnippet') {
      res.status(200).json({ success: true, data: document.extractedText })
      return
    }

    if (!document.cloudinaryUrl) {
      return next(new AppError('Document file URL is not available', 404))
    }

    res.redirect(document.cloudinaryUrl)
  } catch (error) {
    next(error)
  }
}

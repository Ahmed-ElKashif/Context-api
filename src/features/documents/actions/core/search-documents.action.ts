import { Request, Response, NextFunction } from 'express'
import { AppError } from '../../../../core/errors/AppError'
import { DocumentService } from '../../document.service'

// @route   GET /api/documents/search
export const searchDocuments = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const userId = req.user?._id?.toString()
    if (!userId) return next(new AppError('Unauthorized', 401))

    const { q, page = 1, limit = 10 } = req.query
    const skip = (Number(page) - 1) * Number(limit)

    const { documents, totalMatches } = await DocumentService.search(
      userId,
      q as string,
      skip,
      Number(limit)
    )

    res.status(200).json({
      success: true,
      pagination: {
        currentPage: Number(page),
        totalPages: Math.ceil(totalMatches / Number(limit)),
        totalItems: totalMatches,
        limit: Number(limit)
      },
      data: documents
    })
  } catch (error) {
    next(error)
  }
}

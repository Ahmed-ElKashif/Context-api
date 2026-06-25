import { Request, Response, NextFunction } from 'express'
import { AppError } from '../../../../core/errors/AppError'
import { DocumentService } from '../../document.service'

// @route   GET /api/documents
export const getAllDocuments = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const userId = req.user?._id?.toString()
    if (!userId) return next(new AppError('Unauthorized', 401))

    const page = parseInt(req.query.page as string, 10) || 1
    const limit = parseInt(req.query.limit as string, 10) || 1000
    const skip = (page - 1) * limit
    const sortBy = (req.query.sortBy as string) || 'createdAt'
    const sortOrder = req.query.sortOrder === 'asc' ? 1 : -1

    const filters = {
      tags: req.query.tags
        ? (req.query.tags as string).split(',').map((tag) => tag.trim())
        : undefined,
      fileType: req.query.fileType,
      cognitiveLoad: req.query.cognitiveLoad,
      semanticPath: req.query.semanticPath,
      originalClientPath: req.query.originalClientPath
    }

    const { documents, totalDocuments } = await DocumentService.getAll(
      userId,
      filters,
      skip,
      limit,
      sortBy,
      sortOrder
    )

    console.log(`[DEBUG GET_ALL_DOCUMENTS] limit: ${limit}, count: ${documents.length}, total: ${totalDocuments}`);

    res.status(200).json({
      success: true,
      count: documents.length,
      pagination: {
        currentPage: page,
        totalPages: Math.ceil(totalDocuments / limit),
        totalItems: totalDocuments,
        limit
      },
      data: documents
    })
  } catch (error) {
    next(error)
  }
}

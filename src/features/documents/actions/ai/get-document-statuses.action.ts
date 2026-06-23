import { Request, Response, NextFunction } from 'express'
import { AppError } from '../../../../core/errors/AppError'
import { DocumentService } from '../../document.service'

export const getDocumentStatuses = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const userId = req.user?._id?.toString()
    if (!userId) return next(new AppError('Unauthorized', 401))

    const idsParam = req.query.ids as string
    if (!idsParam) {
      res.status(200).json({ success: true, data: [] })
      return
    }

    const ids = idsParam.split(',')
    const documents = await DocumentService.getStatuses(userId, ids)

    res.status(200).json({ success: true, data: documents })
  } catch (error) {
    next(error)
  }
}

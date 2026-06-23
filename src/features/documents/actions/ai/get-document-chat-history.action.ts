import { Request, Response, NextFunction } from 'express'
import { AppError } from '../../../../core/errors/AppError'
import { DocumentModel } from '../../document.model'
import { ModelRegistry } from '../../../../config/models.registry'

export const getDocumentChatHistory = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const id = req.params.id as string
    const userId = req.user!._id.toString()

    const docExists = await DocumentModel.exists({ _id: id, user: userId })
    if (!docExists) {
      return next(new AppError('Document not found', 404))
    }

    const history = await ModelRegistry.documentChatService.getDocumentChatHistory(id, userId)

    res.status(200).json({ success: true, count: history.length, data: history })
  } catch (error) {
    next(error)
  }
}

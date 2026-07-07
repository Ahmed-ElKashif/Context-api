import { Request, Response, NextFunction } from 'express'
import { AppError } from '../../../../core/errors/AppError'
import { DocumentModel } from '../../document.model'
import { AIService } from '../../../ai/ai.service'

export const reanalyzeDocument = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const id = req.params.id as string
    const userId = req.user!._id.toString()

    const document = await DocumentModel.findOne({ _id: id, user: userId })
    if (!document) {
      return next(new AppError('Document not found', 404))
    }

    document.aiStatus = 'Pending'
    await document.save()

    AIService.processPendingDocuments([id]).catch((err: any) => {
      console.error(`[Reanalyze API] Failed to trigger background worker for ${id}:`, err)
    })

    res.status(200).json({
      success: true,
      message: 'Document re-analysis triggered successfully',
      data: document
    })
  } catch (error) {
    next(error)
  }
}


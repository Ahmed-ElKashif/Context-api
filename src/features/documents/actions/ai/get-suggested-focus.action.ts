import { Request, Response, NextFunction } from 'express'
import { SuggestedFocusService } from '../../analysis/suggested-focus.service'

// @route   GET /api/documents/suggested-focus
export const getSuggestedFocus = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const userId = req.user!._id.toString()
    const docs = await SuggestedFocusService.getTopFocusDocuments(userId)
    res.status(200).json({ success: true, count: docs.length, data: docs })
  } catch (error) {
    next(error)
  }
}

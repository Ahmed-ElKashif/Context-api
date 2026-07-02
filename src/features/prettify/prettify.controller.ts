import { Request, Response, NextFunction } from 'express'
import { PrettifyService } from './prettify.service'
import { estimateTokens } from '../../core/services/token-budget.service'
import { AI_MODELS } from '../../config/providers.config'

const PRETTIFY_MODEL = AI_MODELS.OPENAI_DEFAULT
const SYSTEM_PROMPT_TOKEN_OVERHEAD = 500

export const prettifyDocument = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const documentId = req.params.documentId as string
    const userId = req.user?._id?.toString() || (req as any).user?.id
    const force = req.query.force === 'true'

    const userPersona = (req.user as any)?.persona || 'general'
    // Prettify logic
    const { data: result, cached } = await PrettifyService.prettify(documentId, userId, force, userPersona)

    // Log the tokens used if this was not a cache hit
    if (!cached) {
      res.locals.aiMeta = {
        model: PRETTIFY_MODEL,
        tokensUsed: estimateTokens(JSON.stringify(result)) + SYSTEM_PROMPT_TOKEN_OVERHEAD,
        operation: 'prettify'
      }
    }

    res.status(200).json({
      success: true,
      data: result
    })
  } catch (error) {
    next(error)
  }
}

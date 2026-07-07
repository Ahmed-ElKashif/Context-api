import { Request, Response, NextFunction } from 'express'
import { AppError } from '../../../../core/errors/AppError'
import { DocumentModel } from '../../document.model'
import { ModelRegistry } from '../../../../config/models.registry'
import { AI_MODELS } from '../../../../config/providers.config'
import { estimateTokens } from '../../../../core/services/token-budget.service'
import { PromptGuardService } from '../../../ai/security/prompt-guard.service'

export const chatWithDocument = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const id = req.params.id as string
    const { message } = req.body
    const userId = req.user!._id.toString()
    const persona = req.user!.persona || 'general'

    if (!message) {
      return next(new AppError('Message is required', 400))
    }

    // Layer 1 — Sync regex guard (instant, zero cost)
    const guardResult = PromptGuardService.isSafe(message)
    if (!guardResult.safe) {
      console.warn('[PromptGuard] Blocked:', { userId, reason: guardResult.reason, messageSnippet: message.slice(0, 50) })
      return next(new AppError('I cannot fulfill this request due to security policies.', 400))
    }

    // Layer 2 — Async semantic guard (groqFast, ~200-400ms, fails open on error)
    const semanticResult = await PromptGuardService.isSafeSemantically(message)
    if (!semanticResult.safe) {
      console.warn('[SemanticGuard] Blocked:', { userId, reason: semanticResult.reason, messageSnippet: message.slice(0, 50) })
      return next(new AppError('I cannot fulfill this request due to security policies.', 400))
    }

    const docExists = await DocumentModel.exists({ _id: id, user: userId })
    if (!docExists) {
      return next(new AppError('Document not found', 404))
    }

    res.setHeader('Content-Type', 'text/event-stream')
    res.setHeader('Cache-Control', 'no-cache, no-transform')
    res.setHeader('Connection', 'keep-alive')
    res.setHeader('X-Accel-Buffering', 'no')
    res.flushHeaders()

    let fullAiResponse = ''
    try {
      for await (const chunk of ModelRegistry.documentChatService.chatWithDocumentStream(id, userId, message, persona)) {
        res.write(`data: ${JSON.stringify({ content: chunk })}\n\n`)
        if (typeof (res as any).flush === 'function') (res as any).flush()
        fullAiResponse += chunk
      }
      res.write('data: [DONE]\n\n')
      if (typeof (res as any).flush === 'function') (res as any).flush()
    } catch (streamError: any) {
      console.error('[DocumentChatController] Streaming error:', streamError)
      let msg = 'An error occurred during streaming'
      if (
        streamError?.status === 429 ||
        streamError?.message?.includes('429') ||
        streamError?.message?.includes('rate limit') ||
        streamError?.message?.includes('quota') ||
        streamError?.message?.includes('Too Many Requests')
      ) {
        msg = 'The AI service is temporarily unavailable. Please try again later.'
      } else if (streamError?.message) {
        msg = streamError.message
      }
      res.write(`data: ${JSON.stringify({ error: msg })}\n\n`)
      if (typeof (res as any).flush === 'function') (res as any).flush()
    } finally {
      res.locals.aiMeta = {
        model: AI_MODELS.OPENAI_DEFAULT,
        tokensUsed: estimateTokens(message + fullAiResponse) + 1200,
        operation: 'document-chat'
      }
      res.end()
    }
  } catch (error) {
    next(error)
  }
}

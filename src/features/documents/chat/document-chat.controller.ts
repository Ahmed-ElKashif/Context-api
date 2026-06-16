import { Request, Response, NextFunction } from 'express'
import { AppError } from '../../../core/errors/AppError'
import { DocumentModel } from '../document.model'
import { ModelRegistry } from '../../../config/models.registry'
import { estimateTokens } from '../../../core/services/token-budget.service'
import { AIService } from '../../ai/ai.service'
import { PromptGuardService } from '../../ai/security/prompt-guard.service'

export const getDocumentChatHistory = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const id = req.params.id as string
    const userId = req.user!._id.toString()

    // Security: Ensure doc belongs to user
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

export const chatWithDocument = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const id = req.params.id as string
    const { message } = req.body
    const userId = req.user!._id.toString()
    const persona = req.user!.persona || 'general'

    if (!message) {
      return next(new AppError('Message is required', 400))
    }

    // Security: Prompt Injection Guard
    if (!PromptGuardService.isSafe(message)) {
      return next(new AppError('I cannot fulfill this request due to security policies.', 400))
    }

    // Security: Ensure doc belongs to user
    const docExists = await DocumentModel.exists({ _id: id, user: userId })
    if (!docExists) {
      return next(new AppError('Document not found', 404))
    }

    res.setHeader('Content-Type', 'text/event-stream')
    res.setHeader('Cache-Control', 'no-cache, no-transform') // no-transform tells compression middleware to skip buffering this response
    res.setHeader('Connection', 'keep-alive')
    res.setHeader('X-Accel-Buffering', 'no') // disable Nginx/Railway/Render proxy buffering in production
    res.flushHeaders()

    let fullAiResponse = ''
    try {
      for await (const chunk of ModelRegistry.documentChatService.chatWithDocumentStream(id, userId, message, persona)) {
        res.write(`data: ${JSON.stringify({ content: chunk })}\n\n`)
        if (typeof (res as any).flush === 'function') (res as any).flush() // force bytes through compression pipe immediately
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
      // Set AI meta for token-budget and logging middleware
      res.locals.aiMeta = {
        model: 'gpt-4o-mini',
        tokensUsed: estimateTokens(message + fullAiResponse) + 1200, // prompt overhead + context window estimation
        operation: 'document-chat'
      }
      res.end()
    }
  } catch (error) {
    next(error)
  }
}

// @route   POST /api/documents/:id/reanalyze
export const reanalyzeDocument = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const id = req.params.id as string
    const userId = req.user!._id.toString()

    // Ensure document exists and belongs to user
    const document = await DocumentModel.findOne({ _id: id, user: userId })
    if (!document) {
      return next(new AppError('Document not found', 404))
    }

    // Set to pending so the UI updates
    document.aiStatus = 'Pending'
    await document.save()

    // Kick off background job using statically imported AIService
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

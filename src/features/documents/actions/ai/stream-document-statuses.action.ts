import { Request, Response, NextFunction } from 'express'
import { aiEvents } from '../../../ai/ai.events'

export const streamDocumentStatuses = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const userId = req.user?._id?.toString()
    if (!userId) {
      res.status(401).json({ success: false, message: 'Unauthorized' })
      return
    }

    res.setHeader('Content-Type', 'text/event-stream')
    res.setHeader('Cache-Control', 'no-cache, no-transform')
    res.setHeader('Connection', 'keep-alive')
    res.setHeader('X-Accel-Buffering', 'no')

    res.write('retry: 10000\n')
    res.write(`data: ${JSON.stringify({ connected: true })}\n\n`)
    if (typeof (res as any).flush === 'function') (res as any).flush()

    const onStatusUpdate = (event: {
      userId: string
      documentId: string
      aiStatus: string
      document?: any
    }) => {
      if (event.userId === userId) {
        res.write(`data: ${JSON.stringify(event)}\n\n`)
        if (typeof (res as any).flush === 'function') (res as any).flush()
      }
    }

    aiEvents.on('status-update', onStatusUpdate)

    req.on('close', () => {
      aiEvents.off('status-update', onStatusUpdate)
      res.end()
    })
  } catch (error) {
    next(error)
  }
}

import { Worker } from 'bullmq'
import IORedis from 'ioredis'
import { AIService } from '../../features/ai/ai.service'

const connection: any = process.env.REDIS_URL 
  ? new IORedis(process.env.REDIS_URL, { maxRetriesPerRequest: null })
  : {
      host: process.env.REDIS_HOST || 'localhost',
      port: parseInt(process.env.REDIS_PORT || '6379', 10),
      password: process.env.REDIS_PASSWORD || undefined
    }

export const aiDocumentWorker = new Worker(
  'AI_DOCUMENT_QUEUE',
  async (job) => {
    if (job.name === 'analyze-document') {
      const { documentId } = job.data
      console.log(`[AIWorker] Processing document ${documentId}...`)
      try {
        await AIService.processPendingDocuments([documentId])
        console.log(`[AIWorker] Finished processing document ${documentId}`)
        // Notifications are handled by SuggestedFocusService.checkAndNotifyFocus
        // called inside DocumentPipelineService after DB update
      } catch (error) {
        console.error(`[AIWorker] Error processing document ${documentId}:`, error)
        throw error // Throw to let BullMQ handle retries
      }
    }
  },
  { 
    connection,
    concurrency: 5 // Process up to 5 documents concurrently
  }
)

aiDocumentWorker.on('failed', (job, err) => {
  console.error(`[AIWorker] Job ${job?.id} failed:`, err.message)
})

aiDocumentWorker.on('error', (err) => {
  console.error(`[AIWorker] Redis connection error:`, err.message)
})

aiDocumentWorker.on('completed', (job) => {
  console.log(`[AIWorker] Job ${job.id} completed successfully.`)
})

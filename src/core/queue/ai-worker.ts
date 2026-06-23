import { Worker } from 'bullmq'
import { AIService } from '../../features/ai/ai.service'

const redisOptions = {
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
      } catch (error) {
        console.error(`[AIWorker] Error processing document ${documentId}:`, error)
        throw error // Throw to let BullMQ handle retries
      }
    }
  },
  { 
    connection: redisOptions,
    concurrency: 5 // Process up to 5 documents concurrently
  }
)

aiDocumentWorker.on('failed', (job, err) => {
  console.error(`[AIWorker] Job ${job?.id} failed:`, err.message)
})

aiDocumentWorker.on('completed', (job) => {
  console.log(`[AIWorker] Job ${job.id} completed successfully.`)
})

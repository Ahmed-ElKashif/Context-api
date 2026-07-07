import { Queue } from 'bullmq'
import IORedis from 'ioredis'

const connection: any = process.env.REDIS_URL 
  ? new IORedis(process.env.REDIS_URL, { maxRetriesPerRequest: null })
  : {
      host: process.env.REDIS_HOST || 'localhost',
      port: parseInt(process.env.REDIS_PORT || '6379', 10),
      password: process.env.REDIS_PASSWORD || undefined
    }

export const aiDocumentQueue = new Queue('AI_DOCUMENT_QUEUE', {
  connection,
  defaultJobOptions: {
    attempts: 3,
    backoff: { type: 'exponential', delay: 5000 }, // 5s → 10s → 20s
    removeOnComplete: { count: 100 },  // Keep last 100 completed jobs for debugging
    removeOnFail: { count: 200 }       // Keep last 200 failed jobs for post-mortem
  }
})

aiDocumentQueue.on('error', (err) => {
  console.error(`[AIQueue] Redis connection error:`, err.message)
})

export class AIQueueService {
  static async enqueueDocumentAnalysis(documentIds: string[]) {
    // We enqueue one job per document to allow them to be processed independently
    const jobs = documentIds.map((id) => ({
      name: 'analyze-document',
      data: { documentId: id }
    }))
    
    await aiDocumentQueue.addBulk(jobs)
    console.log(`[AIQueueService] Enqueued ${documentIds.length} documents for AI analysis.`)
  }
}

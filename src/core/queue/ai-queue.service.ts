import { Queue } from 'bullmq'

const redisOptions = {
  host: process.env.REDIS_HOST || 'localhost',
  port: parseInt(process.env.REDIS_PORT || '6379', 10),
  password: process.env.REDIS_PASSWORD || undefined
}

export const aiDocumentQueue = new Queue('AI_DOCUMENT_QUEUE', { connection: redisOptions })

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

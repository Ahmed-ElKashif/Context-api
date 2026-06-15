import { DocumentModel } from '../documents/document.model'
import { AppError } from '../../core/errors/AppError'
import { PrettifyValidatorService } from '../ai/prettify/prettify-validator.service'
import { PrettifyAgentService, type PrettifyResult } from '../ai/prettify/prettify-agent.service'
import { DocumentClassifier } from '../ai/prettify/document-classifier'
import { ModelRegistry } from '../../config/models.registry'

export class PrettifyService {
  static async prettify(documentId: string, userId: string, force: boolean = false, userPersona: string = 'general'): Promise<{ data: PrettifyResult, cached: boolean }> {
    const document = await DocumentModel.findById(documentId)
    
    if (!document) {
      throw new AppError('Document not found.', 404)
    }

    if (document.user.toString() !== userId.toString()) {
      throw new AppError('You do not have permission to prettify this document.', 403)
    }

    if (document.aiStatus === 'Failed') {
      throw new AppError(
        'This document failed analysis. Please re-analyze it before prettifying.',
        400
      )
    }

    if (document.aiStatus !== 'Analyzed') {
      throw new AppError(
        'Please wait until the Neural Cortex finishes analyzing this document before prettifying.',
        400
      )
    }

    const validTypes = ['Excel', 'Word', 'TextSnippet']
    if (!validTypes.includes(document.fileType)) {
      throw new AppError(`Prettify is not supported for ${document.fileType} files.`, 422)
    }

    const rawText = document.extractedText
    if (!rawText || rawText.trim().length === 0) {
      throw new AppError('No text content found. The document appears to be empty.', 400)
    }

    if (!force && document.prettifiedJson) {
      console.log(`[Prettify] Cache hit for document ${documentId}`)
      return { data: document.prettifiedJson as PrettifyResult, cached: true }
    }

    PrettifyValidatorService.validate(rawText, document.fileType)

    const metadata = DocumentClassifier.classifyDocument(rawText, userPersona)
    metadata.orchestratorTags = document.tags || []
    metadata.cognitiveLoad = document.cognitiveLoad || null

    let result: PrettifyResult
    try {
      result = await ModelRegistry.prettifyAgentService.prettify(rawText, document.fileType, metadata)
    } catch (error: any) {
      // Re-throw AppErrors as-is (the prettify agent already throws clean AppErrors for timeouts etc.)
      if (error instanceof AppError) throw error
      if (
        error?.status === 429 ||
        error?.message?.includes('429') ||
        error?.message?.includes('rate limit') ||
        error?.message?.includes('quota') ||
        error?.message?.includes('Too Many Requests')
      ) {
        throw new AppError('The AI service is temporarily unavailable. Please try again later.', 429)
      }
      console.error('[PrettifyService] Prettify failed:', error)
      throw new AppError('AI formatting failed. Please try again.', 500)
    }

    // Inject the metadata into the result so the frontend can display it
    result.metadata = metadata

    document.prettifiedJson = result
    document.markModified('prettifiedJson') // 🛠️ CRITICAL FIX: Tell Mongoose that the Mixed type was updated!
    await document.save()

    return { data: result, cached: false }
  }
}

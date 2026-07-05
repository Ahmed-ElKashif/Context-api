import { z } from 'zod'
import { BaseChatModel } from '@langchain/core/language_models/chat_models'
import { AppError } from '../../../core/errors/AppError'
import { DocumentMetadata } from './document-classifier'
import {
  ExcelPrettifySchema,
  DocumentPrettifySchema,
  PrettifyResult,
  DocumentPrettifyResult,
  ExcelPrettifyResult
} from './schemas/prettify.schema'

export {
  ExcelPrettifySchema,
  DocumentPrettifySchema,
  PrettifyResult,
  DocumentPrettifyResult,
  ExcelPrettifyResult
}
import { BASE_PROMPT } from './prompts/base.prompt'
import { ExampleRegistry } from './prompts/examples'

export class PrettifyAgentService {
  constructor(private readonly model: BaseChatModel) {}

  async prettify(rawText: string, fileType: string, metadata?: DocumentMetadata): Promise<PrettifyResult> {
    const schema = fileType === 'Excel' ? ExcelPrettifySchema : DocumentPrettifySchema

    try {
      const result = await this._invokeModel(rawText, schema, metadata)
      this._validateResult(result, rawText)
      return result
    } catch (error) {
      console.warn('[PrettifyAgent] Initial parse failed, retrying with stripped text...', error)
      // Attempt 2: Strip special characters that might be confusing the model
      // Preserve Arabic/Hebrew/RTL Unicode ranges, Markdown formatting, and specific punctuation
      const strippedText = rawText.replace(/[^\w\s.,;:!?()"\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF\u0590-\u05FF\-*_#\[\]|<>\\/،؟؛]/g, '')
      try {
        const retryResult = await this._invokeModel(strippedText, schema, metadata)
        this._validateResult(retryResult, strippedText)
        return retryResult
      } catch (retryError) {
        console.error('[PrettifyAgent] Retry parse failed:', retryError)
        throw new AppError('AI failed to structure this document. The content may contain unsupported formatting or might be too sparse.', 500)
      }
    }
  }

  private _validateResult(result: PrettifyResult, rawText: string) {
    if (result.type === 'document' && (!result.blocks || result.blocks.length === 0)) {
      throw new Error('AI returned 0 blocks for the document.')
    }
    if (result.type === 'spreadsheet' && (!result.sheets || result.sheets.length === 0)) {
      throw new Error('AI returned 0 sheets for the spreadsheet.')
    }
  }

  private static readonly TIMEOUT_MS = 300000

  private async _invokeModel(text: string, schema: z.ZodType<PrettifyResult>, metadata?: DocumentMetadata): Promise<PrettifyResult> {
    const controller = new AbortController()
    const timeoutId = setTimeout(() => controller.abort(), PrettifyAgentService.TIMEOUT_MS)

    let systemPrompt = BASE_PROMPT
    if (metadata) {
      const language = metadata.detectedLanguage || 'english'
      const loader = ExampleRegistry[language]?.[metadata.detectedType]
      if (loader) {
        const module = await loader()
        systemPrompt += `\n\n═══════════════════════════════════════════════
 DOCUMENT TYPE: ${metadata.detectedType.toUpperCase()}
═══════════════════════════════════════════════
This document is classified as ${metadata.detectedType}.
${module.instructions}

🔴 CRITICAL: You MUST use the following JSON structure as the template for your "blocks" array:
--- JSON EXAMPLE OF "blocks" ARRAY ---
${JSON.stringify(module.example, null, 2)}
--- END EXAMPLE ---
`
      }
    }

    if (metadata?.orchestratorTags?.length || metadata?.cognitiveLoad) {
      systemPrompt += `\n
ADDITIONAL CONTEXT (from prior AI analysis):
- Domain Tags: ${metadata.orchestratorTags?.join(', ') || 'Not available'}
- Cognitive Load: ${metadata.cognitiveLoad || 'Unknown'}

Use these domain tags to make section headings and terminology more specific to the document's subject matter.
If cognitive load is "Heavy", aggressively break dense paragraphs into sub-sections, tables, and bullet lists for maximum readability.
If cognitive load is "Light", use a cleaner, simpler structure without over-engineering the layout.
`
    }

    try {
      const structuredModel = this.model.withStructuredOutput(schema)
      const response = await structuredModel.invoke(
        [
          ['system', systemPrompt],
          ['human', `Format the following content:\n\n${text}`]
        ],
        { signal: controller.signal }
      )
      return response as PrettifyResult
    } catch (error: any) {
      if (error.name === 'AbortError') {
        throw new AppError('Prettify timed out. The document may be too complex. Try a shorter version.', 504)
      }
      throw error // Propagate to retry block
    } finally {
      clearTimeout(timeoutId)
    }
  }
}

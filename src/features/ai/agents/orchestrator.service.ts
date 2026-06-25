import { z } from 'zod'
import { BaseChatModel } from '@langchain/core/language_models/chat_models'
import { HumanMessage, SystemMessage } from '@langchain/core/messages'
import { DocumentLanguage } from '../../../core/utils/language-detector'

/**
 * @description Defines the output structure expected from the Orchestrator Agent.
 */
export interface DocumentMetadata {
  type: 'PDF' | 'Word' | 'Image' | 'TextSnippet' | 'Excel'
  summary: string
  tags: string[]
}

export class OrchestratorService {
  constructor(private readonly model: BaseChatModel) {}

  // ==========================================
  // SCHEMA DEFINITION
  // ==========================================

  private static OrchestratorOutputSchema = z.object({
    type: z.enum(['PDF', 'Word', 'Image', 'TextSnippet', 'Excel']).describe('Classify the document type.'),
    summary: z.string().describe('A clear, 7-10 sentence summary of the document content.'),
    tags: z.array(z.string()).describe('An array of 4 to 8 highly specific, descriptive tags.')
  })

  // ==========================================
  // AGENT EXECUTION
  // ==========================================

  /**
   * Invokes the Orchestrator to analyze document text and extract structured metadata.
   * The LLM model is injected — never constructed here (SRP).
   * createReactAgent() stays inside this method intentionally: the LangGraph graph
   * is stateful per thread_id, so a fresh graph is correct per invocation.
   * Only the MODEL is shared and injected.
   */
  public async analyzeDocumentMetadata(
    documentId: string,
    textPreview: string,
    persona: string = 'general',
    language: DocumentLanguage = 'english'
  ): Promise<DocumentMetadata> {
    // Dynamic Persona Dictionary
    const personaPrompts: Record<string, string> = {
      general: 'Write a clear, easy-to-understand summary that anyone can digest.',
      professional:
        'Write a concise, executive-level brief focusing on actionable business insights, bottom-line impacts, and key metrics.',
      student:
        'Write an educational summary highlighting key concepts, definitions, and potential study points or exam topics.',
      developer:
        'Write a highly technical summary focusing on architecture, code patterns, algorithms, system design, and technical specifications.'
    }

    const stylingRule = personaPrompts[persona.toLowerCase()] || personaPrompts['general']

    const languageRule = language === 'arabic'
      ? `The document is in Arabic. You MUST write the summary and all tags strictly in Arabic (العربية). Do NOT use English, French, or any other language.`
      : `The document is in English. You MUST write the summary and all tags strictly in English. Do NOT use French, Arabic, or any other language.`

    const systemPrompt = new SystemMessage(`
      ═══ ROLE ═══
      You are an elite Document Orchestrator.

      ═══ TASK ═══
      Analyze the provided document text and extract structured metadata:
      - Classify the document type
      - Generate a 7-10 sentence summary
      - Extract 4-8 highly specific, descriptive tags

      ═══ PERSONA ═══
      The user who uploaded this document has the persona: "${persona}".
      Summary style: ${stylingRule}

      ═══ LANGUAGE RULE ═══
      ${languageRule}

      ═══ REMINDER ═══
      Summary style: ${stylingRule} | Language: ${language} only. No other languages.
    `)

    const llm = this.model.withStructuredOutput(OrchestratorService.OrchestratorOutputSchema)

    let response

    // Strict Try/Catch on Model Execution
    try {
      response = await llm.invoke(
        [
          systemPrompt,
          new HumanMessage(`Analyze the following document text:\n\n${textPreview}`)
        ],
        // ⏱️ 30s deadline: single structured output call.
        { timeout: 30_000 }
      )
      
      return {
        type: response.type || 'TextSnippet',
        summary: response.summary || 'Summary could not be generated.',
        tags: response.tags && response.tags.length > 0 ? response.tags : ['Uncategorized']
      }
    } catch (error: any) {
      console.warn('[OrchestratorService] Tool calling failed. Retrying with plain JSON fallback...', error?.message)

      try {
        const plainSystemMessage = new SystemMessage(
          systemPrompt.content +
          `\n\nCRITICAL: You must return ONLY a raw JSON object wrapped in a markdown code block (\`\`\`json ... \`\`\`). Do not add any conversational text. The JSON must exactly match this format: {"type": "PDF" | "Word" | "Image" | "TextSnippet" | "Excel", "summary": "string", "tags": ["string"]}`
        )

        const fallbackResponse = await this.model.invoke(
          [
            plainSystemMessage,
            new HumanMessage(`Analyze the following document text:\n\n${textPreview}`)
          ],
          { timeout: 30_000 }
        )
        const content = typeof fallbackResponse.content === 'string' ? fallbackResponse.content : ''
        
        const jsonMatch = content.match(/```(?:json)?\s*([\s\S]*?)\s*```/) || content.match(/{[\s\S]*}/)
        if (!jsonMatch) throw new Error('No JSON found in fallback response')

        const parsed = JSON.parse(jsonMatch[1] || jsonMatch[0])
        const validated = OrchestratorService.OrchestratorOutputSchema.parse(parsed)
        
        return {
          type: validated.type || 'TextSnippet',
          summary: validated.summary || 'Summary could not be generated.',
          tags: validated.tags && validated.tags.length > 0 ? validated.tags : ['Uncategorized']
        }
      } catch (fallbackErr) {
        console.error('[OrchestratorService] Plain JSON fallback also failed:', fallbackErr)
        throw new Error('Orchestrator execution failed.')
      }
    }
  }
}

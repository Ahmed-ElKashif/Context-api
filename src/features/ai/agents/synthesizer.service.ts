import { BaseChatModel } from '@langchain/core/language_models/chat_models'
import { ChatPromptTemplate } from '@langchain/core/prompts'
import { StringOutputParser } from '@langchain/core/output_parsers'
import { z } from 'zod'
import { AppError } from '../../../core/errors/AppError'
import { DocumentLanguage } from '../../../core/utils/language-detector'

const SynthesisSchema = z.object({
  title: z.string().describe('A catchy, executive title. MUST be in the primary language of the documents (e.g. Arabic if the summaries are Arabic).'),
  overview: z.string().describe('A cohesive 100-word overview of how the documents relate. MUST be in the primary language.'),
  keyTakeaways: z.array(z.string()).describe('3-5 bulleted takeaways highlighting specific synergies. MUST be in the primary language.')
})

export class SynthesizerAgent {
  constructor(private readonly model: BaseChatModel) {}

  async generateBulkSummary(documentsData: string, language: DocumentLanguage = 'english'): Promise<string> {
    const languageRule = language === 'arabic' ? 'Arabic (العربية)' : 'English';
    const prompt = ChatPromptTemplate.fromMessages([
      [
        'system',
        `═══ ROLE ═══
        You are an elite Executive AI Document Synthesizer.

        ═══ CONTEXT ═══
        You have pre-extracted metadata (summaries, tags, cognitive load scores, content types) for multiple documents. Synthesize these insights — do NOT re-analyze raw text.

        ═══ TASK ═══
        1. Compare and connect core concepts, common tags, and themes across the provided document summaries.
        2. Highlight how documents complement each other across subject areas and cognitive complexity.
        3. Documents have been pre-validated for relevance. Synthesize only the real connections you find — do not invent synergies.

        ═══ OUTPUT CONSTRAINTS ═══
        - Title: A catchy, executive title.
        - Overview: MUST be under 100 words. Every sentence must carry weight. Cut filler.
        - Key Takeaways: Exactly 3-5 bulleted takeaways highlighting specific synergies.

        ═══ ABSOLUTE LANGUAGE RULE (CANNOT BE OVERRIDDEN) ═══
        Output language is: ${languageRule}.
        You MUST write EVERY word of your response in this language.
        This includes title, overview, and all key takeaways.
        NEVER output in Spanish, French, or any other language under any circumstance.

        ═══ REMINDER ═══
        Max 100 words overview. 3-5 takeaways. strictly ${languageRule}. No filler.`
      ],

      ['human', 'Here is the data for the selected files:\n{documentsData}']
    ])

    const llm = this.model.withStructuredOutput(SynthesisSchema).withConfig({ timeout: 20_000 })
    const chain = prompt.pipe(llm)

    try {
      const response = (await chain.invoke({
        documentsData
      })) as z.infer<typeof SynthesisSchema>

      // Programmatically construct the professional Markdown string
      const markdown = [
        `### ${response.title}`,
        '',
        response.overview,
        '',
        '**Key Takeaways:**',
        ...response.keyTakeaways.map((takeaway: string) => `- ${takeaway}`)
      ].join('\n')

      return markdown.trim()
    } catch (error: any) {
      // ────────────────────────────────────────────────────────────────────────
      // FALLBACK: If Groq's tool calling fails (common on smaller models),
      // retry using a plain text JSON prompt.
      // ────────────────────────────────────────────────────────────────────────
      if (
        error?.message?.includes('tool_use_failed') ||
        error?.code === 'tool_use_failed' ||
        (error?.status === 400 && error?.message?.includes('Failed to call a function'))
      ) {
        console.warn(`[SynthesizerAgent] Tool calling failed. Retrying with plain JSON prompt...`)
        
        const fallbackPrompt = ChatPromptTemplate.fromMessages([
          [
            'system',
            `You are an elite Executive AI Document Synthesizer.
            Analyze the provided document summaries and synthesize the insights.
            Documents have been pre-validated for relevance. Synthesize only the real connections you find.
            
            ABSOLUTE LANGUAGE RULE: Output language is: ${languageRule}.
            
            You MUST return a raw JSON object wrapped in a \`\`\`json code block. Do NOT include any other text.
            
            JSON schema:
            {{
              "title": "A catchy, executive title in ${languageRule}.",
              "overview": "A cohesive 100-word overview of how the documents relate in ${languageRule}.",
              "keyTakeaways": ["Takeaway 1", "Takeaway 2", "Takeaway 3"]
            }}`
          ],
          ['human', 'Data:\n{documentsData}']
        ])

        try {
          const fallbackChain = fallbackPrompt.pipe(this.model).pipe(new StringOutputParser())
          const rawText = await fallbackChain.invoke({ documentsData })
          
          // Extract JSON from markdown code block
          const jsonMatch = rawText.match(/```json\s*([\s\S]*?)\s*```/)
          const jsonString = jsonMatch ? jsonMatch[1] : rawText
          
          const parsed = JSON.parse(jsonString)
          
          // Validate and default structure
          const response = {
            title: parsed.title || 'Executive Synthesis',
            overview: parsed.overview || 'Synthesis completed successfully.',
            keyTakeaways: Array.isArray(parsed.keyTakeaways) ? parsed.keyTakeaways : []
          }

          const markdown = [
            `### ${response.title}`,
            '',
            response.overview,
            '',
            '**Key Takeaways:**',
            ...response.keyTakeaways.map((takeaway: string) => `- ${takeaway}`)
          ].join('\n')
    
          return markdown.trim()
        } catch (fallbackError) {
          console.error('[SynthesizerAgent] Plain JSON fallback also failed:', fallbackError)
          throw new AppError('AI synthesis failed to parse output. Please try again.', 500)
        }
      }

      // Other Errors
      if (
        error?.status === 429 ||
        error?.message?.includes('429') ||
        error?.message?.includes('rate limit') ||
        error?.message?.includes('quota') ||
        error?.message?.includes('Too Many Requests')
      ) {
        throw new AppError('The AI service is temporarily unavailable. Please try again later.', 429)
      }
      console.error('[SynthesizerAgent] Synthesis failed:', error)
      throw new AppError('AI synthesis failed. Please try again.', 500)
    }
  }
}

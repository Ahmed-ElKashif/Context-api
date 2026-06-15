import { ChatOpenAI } from '@langchain/openai'
import { BaseChatModel } from '@langchain/core/language_models/chat_models'
import { ChatPromptTemplate } from '@langchain/core/prompts'
import { z } from 'zod'
import { AppError } from '../../../core/errors/AppError'

// ─── Module-level default (production) ──────────────────────────────────────
const defaultSynthesizerModel = new ChatOpenAI({
  model: 'gpt-4o-mini',
  temperature: 0.3,
  maxTokens: 400  // Hard ceiling — keeps the synthesis concise and scannable
})

const SynthesisSchema = z.object({
  title: z.string().describe('A catchy, executive title. MUST be in the primary language of the documents (e.g. Arabic if the summaries are Arabic).'),
  overview: z.string().describe('A cohesive 100-word overview of how the documents relate. MUST be in the primary language.'),
  keyTakeaways: z.array(z.string()).describe('3-5 bulleted takeaways highlighting specific synergies. MUST be in the primary language.')
})

export class SynthesizerAgent {
  constructor(private readonly model: BaseChatModel) {}

  async generateBulkSummary(documentsData: string): Promise<string> {
    const prompt = ChatPromptTemplate.fromMessages([
      [
        'system',
        `You are an elite Executive AI Document Synthesizer. You have been provided with rich pre-extracted metadata (Orchestrator summaries, tags, cognitive load scores, and content types) for multiple documents uploaded by the user. Your job is to synthesize these pre-computed insights into a cohesive executive overview without needing or re-analyzing raw text.
        
        GUIDELINES:
        1. Compare and connect the core concepts, common tags, and themes across the provided document summaries.
        2. Highlight how the documents complement each other across their specific subject areas and cognitive complexity.
        3. Even if documents cover distinct topics, group them logically into an executive overview. Never dismiss documents as unrelated.
        4. LANGUAGE RULE: Detect the primary language of the provided document summaries. Write your ENTIRE synthesis in that SAME language. If the summaries are in Arabic, your output MUST be in Arabic.
        
        LENGTH CONSTRAINT — CRITICAL:
        Your overview MUST be concise (under 100 words).
        Provide exactly 3-5 key takeaways.
        Be sharp and executive — every sentence must carry weight. Cut filler, cut repetition.`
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

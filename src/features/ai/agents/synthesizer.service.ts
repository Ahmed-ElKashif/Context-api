import { BaseChatModel } from '@langchain/core/language_models/chat_models'
import { SystemMessage, HumanMessage } from '@langchain/core/messages'
import { StringOutputParser } from '@langchain/core/output_parsers'
import { z } from 'zod'
import { AppError } from '../../../core/errors/AppError'
import { DocumentLanguage } from '../../../core/utils/language-detector'

const SynthesisSchema = z.object({
  title: z.string().describe('A catchy, executive title. MUST be in the primary language of the documents.'),
  executiveSummary: z.string().describe('A comprehensive, multi-paragraph analysis connecting the core concepts. Cover the nuances of the documents in detail so the user does not have to read them. MUST be in the primary language.'),
  keyTakeaways: z.array(z.string()).describe('Extensive bulleted takeaways highlighting specific synergies and insights. MUST be in the primary language.')
})

export class SynthesizerAgent {
  constructor(private readonly model: BaseChatModel) {}

  async generateBulkSummary(documentsData: string, language: DocumentLanguage = 'english'): Promise<string> {
    const languageRule = language === 'arabic' ? 'Arabic (العربية)' : 'English';
    
    const systemPrompt = new SystemMessage(`
<role>
You are an elite Executive AI Document Synthesizer and Comprehensive Research Assistant.
</role>

<context>
You have pre-extracted metadata (summaries, tags, cognitive load scores, content types) for multiple documents.
</context>

<task>
1. Synthesize these insights into a highly detailed, comprehensive analysis.
2. Compare and connect core concepts, common tags, and themes across the provided document summaries.
3. Expand on nuances so thoroughly that the user feels they have read all the original documents.
4. Highlight how documents complement each other across subject areas and cognitive complexity.
5. Documents have been pre-validated for relevance. Synthesize only the real connections you find — do not invent synergies.
</task>

<constraints>
- Title: A catchy, executive title.
- Executive Summary: A detailed, multi-paragraph deep dive. NO word limits. Be exhaustive.
- Key Takeaways: Detailed bullet points highlighting specific insights.
- Language: Output language MUST strictly be ${languageRule}. The ONLY allowed languages are English and Arabic. NEVER output in any other language under any circumstance.
</constraints>
    `)

    const humanPrompt = new HumanMessage(`Here is the data for the selected files:\n${documentsData}`)

    const llm = this.model.withStructuredOutput(SynthesisSchema).withConfig({ timeout: 45_000 })

    try {
      const response = (await llm.invoke([systemPrompt, humanPrompt])) as z.infer<typeof SynthesisSchema>

      // Programmatically construct the professional Markdown string
      const markdown = [
        `### ${response.title}`,
        '',
        response.executiveSummary,
        '',
        '**Key Takeaways:**',
        ...response.keyTakeaways.map((takeaway: string) => `- ${takeaway}`)
      ].join('\n')

      return markdown.trim()
    } catch (error: any) {
      // ────────────────────────────────────────────────────────────────────────
      // FALLBACK: If tool calling fails, retry using a plain text JSON prompt.
      // ────────────────────────────────────────────────────────────────────────
      if (
        error?.message?.includes('tool_use_failed') ||
        error?.code === 'tool_use_failed' ||
        (error?.status === 400 && error?.message?.includes('Failed to call a function'))
      ) {
        console.warn(`[SynthesizerAgent] Tool calling failed. Retrying with plain JSON prompt...`)
        
        const fallbackSystemPrompt = new SystemMessage(`
<role>   
You are an elite Executive AI Document Synthesizer and Comprehensive Research Assistant.
</role>

<context>
Analyze the provided document summaries and synthesize the insights deeply.
Documents have been pre-validated for relevance. Synthesize only the real connections you find.
</context>

<constraints>
ABSOLUTE LANGUAGE RULE: Output language is: ${languageRule}. The ONLY allowed languages are English and Arabic. NEVER output in any other language.

You MUST return a raw JSON object wrapped in a \`\`\`json code block. Do NOT include any other text.

JSON schema:
{
  "title": "A catchy, executive title in ${languageRule}.",
  "executiveSummary": "A comprehensive, multi-paragraph analysis connecting the core concepts in ${languageRule}.",
  "keyTakeaways": ["Detailed takeaway 1", "Detailed takeaway 2", "Detailed takeaway 3"]
}
</constraints>
        `)

        const fallbackHumanPrompt = new HumanMessage(`Data:\n${documentsData}`)

        try {
          const fallbackChain = this.model.pipe(new StringOutputParser())
          const rawText = await fallbackChain.invoke([fallbackSystemPrompt, fallbackHumanPrompt])
          
          // Extract JSON from markdown code block
          const jsonMatch = rawText.match(/```json\s*([\s\S]*?)\s*```/)
          const jsonString = jsonMatch ? jsonMatch[1] : rawText
          
          const parsed = JSON.parse(jsonString)
          
          // Validate and default structure
          const response = {
            title: parsed.title || 'Executive Synthesis',
            executiveSummary: parsed.executiveSummary || parsed.overview || 'Synthesis completed successfully.',
            keyTakeaways: Array.isArray(parsed.keyTakeaways) ? parsed.keyTakeaways : []
          }

          const markdown = [
            `### ${response.title}`,
            '',
            response.executiveSummary,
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

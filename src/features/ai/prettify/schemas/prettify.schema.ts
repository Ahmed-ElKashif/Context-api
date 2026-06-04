import { z } from 'zod'
import { DocumentMetadata } from '../document-classifier'

export const ExcelPrettifySchema = z.object({
  type: z.literal('spreadsheet'),
  language: z.string(),
  direction: z.enum(['rtl', 'ltr']),
  sheets: z.array(
    z.object({
      name: z.string(),
      headers: z.array(z.string()),
      rows: z.array(z.array(z.string()))
    })
  )
})

export const DocumentPrettifySchema = z.object({
  type: z.literal('document'),
  language: z.string(),
  direction: z.enum(['rtl', 'ltr']),
  sections: z.array(
    z.object({
      heading: z.string().describe("The heading for this section. For exams, each question MUST be its own section with heading 'Question X'."),
      level: z.number().int().min(1).max(5).describe("Heading level (1-5). Use level 3 for individual questions."),
      content: z.string().nullable().optional().describe("The main text content. For exams, put the question text here."),
      bulletItems: z.array(z.string()).nullable().optional().describe("Bullet points. For exams, put the A, B, C, D choices here."),
      numberedItems: z.array(z.string()).nullable().optional().describe("Numbered list. 🔴 CRITICAL: NEVER use this for Exam Questions! Use only for basic instructions or steps.")
    })
  ).describe("Array of document sections. For exams, YOU MUST CREATE A NEW SECTION OBJECT FOR EVERY SINGLE QUESTION.")
})

// ── Inferred types ───────────────────────────────────────────────────────────
export type ExcelPrettifyResult = z.infer<typeof ExcelPrettifySchema> & { metadata?: DocumentMetadata }
export type DocumentPrettifyResult = z.infer<typeof DocumentPrettifySchema> & { metadata?: DocumentMetadata }
export type PrettifyResult = ExcelPrettifyResult | DocumentPrettifyResult

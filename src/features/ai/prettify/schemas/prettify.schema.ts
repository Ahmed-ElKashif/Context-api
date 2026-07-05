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

export const PrettifyBlockSchema = z.discriminatedUnion('type', [
  z.object({ type: z.literal('heading'), level: z.number().int().min(1).max(6).describe("1 for Main Title, 2 for Sections, 3 for Sub-sections/Questions"), text: z.string() }),
  z.object({ type: z.literal('paragraph'), text: z.string().describe("Standard text content. May contain basic markdown like **bold**.") }),
  z.object({ type: z.literal('code'), language: z.string().nullable().optional(), text: z.string().describe("Raw source code snippet") }),
  z.object({ type: z.literal('quote'), text: z.string().describe("Important callouts, warnings, or blockquotes") }),
  z.object({ type: z.literal('bullet_list_item'), text: z.string() }),
  z.object({ type: z.literal('numbered_list_item'), text: z.string() }),
  z.object({ type: z.literal('mcq_option'), letter: z.string().describe("e.g. A, B, C, D"), text: z.string() }),
  z.object({ type: z.literal('table'), headers: z.array(z.string()), rows: z.array(z.array(z.string())) }),
  z.object({ type: z.literal('divider') }),
]);

export type PrettifyBlock = z.infer<typeof PrettifyBlockSchema>;

export const DocumentPrettifySchema = z.object({
  type: z.literal('document'),
  language: z.string(),
  direction: z.enum(['rtl', 'ltr']),
  blocks: z.array(PrettifyBlockSchema).describe("An array of robust building blocks representing the document structure, similar to Notion.")
})

// ── Inferred types ───────────────────────────────────────────────────────────
export type ExcelPrettifyResult = z.infer<typeof ExcelPrettifySchema> & { metadata?: DocumentMetadata }
export type DocumentPrettifyResult = z.infer<typeof DocumentPrettifySchema> & { metadata?: DocumentMetadata }
export type PrettifyResult = ExcelPrettifyResult | DocumentPrettifyResult

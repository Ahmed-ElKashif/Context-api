import * as exam from './exam'
import * as techDoc from './tech-doc'
import * as meetingNotes from './meeting-notes'
import * as legal from './legal'
import * as recipe from './recipe'
import * as resume from './resume'
import * as invoice from './invoice'
import * as report from './report'
import * as email from './email'
import * as financial from './financial'
import * as unclassified from './unclassified'
import { DocumentType } from '../../document-classifier'

export interface PromptModule {
  instructions: string
  example: any
}

// Maps the detected DocumentType exactly to its respective Few-Shot Prompt Module
export const ExampleRegistry: Record<DocumentType, PromptModule> = {
  'Exam/Quiz': exam,
  'Technical Documentation': techDoc,
  'Meeting Notes': meetingNotes,
  'Legal Document': legal,
  'Recipe/Procedure': recipe,
  'Resume': resume,
  'Invoice': invoice,
  'Report': report,
  'Email Thread': email,
  'Financial Statement': financial,
  'General Document': unclassified
}

import { z } from 'zod'
import { BaseChatModel } from '@langchain/core/language_models/chat_models'
import { SystemMessage, HumanMessage } from '@langchain/core/messages'
import { DocumentModel } from '../../documents/document.model'
import Folder from '../../folders/folder.model'
import { AppError } from '../../../core/errors/AppError'

/**
 * @description Owns all AI-driven folder organization logic.
 *
 * Responsibilities:
 *  1. Generating a semantic folder proposal for a set of documents (LLM call)
 *  2. Applying that proposal by physically creating MongoDB folders and
 *     moving documents, including pruning empty ghost folders afterwards.
 *
 * The LLM model is injected via `init()` — never constructed inside a method.
 * ModelRegistry calls `FolderOrganizerService.init()` at startup.
 */
export class FolderOrganizerService {
  constructor(private readonly organizerModel: BaseChatModel) {}

  // ==========================================
  // SEMANTIC FOLDER PROPOSAL (AI)
  // ==========================================

  /**
   * Asks the LLM to propose a logical folder structure for the given documents.
   * Uses existing summaries and tags — zero raw text is sent to the model.
   */
  async generateSemanticProposal(
    userId: string,
    documents: { _id?: string; id?: string; title: string }[]
  ) {
    // 1. Get existing folder paths so the AI doesn't reinvent the wheel
    const allPaths = await Folder.distinct('path', { user: userId })
    const existingPaths = allPaths.filter((p: string) => !p.toLowerCase().includes('random files'))

    // 2. Fetch rich semantic metadata for each document from the DB
    const docIds = documents.map((d) => d._id || d.id).filter(Boolean) as string[]
    const dbDocs = await DocumentModel.find({ _id: { $in: docIds }, user: userId })
      .select(
        '_id title summary tags fileType contentType isOrganized aiStatus folder originalClientPath semanticPath'
      )
      .populate('folder')

    if (dbDocs.length === 0) return []

    // Guard: all documents must be fully analyzed before organizing
    const failedDocs = dbDocs.filter((doc) => doc.aiStatus === 'Failed')
    if (failedDocs.length > 0) {
      throw new AppError(
        'One or more selected documents failed analysis. Please re-analyze them before organizing.',
        400
      )
    }

    const unanalyzedDocs = dbDocs.filter((doc) => doc.aiStatus !== 'Analyzed')
    if (unanalyzedDocs.length > 0) {
      throw new AppError(
        'Please wait until the Neural Cortex finishes analyzing all selected documents before organizing.',
        400
      )
    }

    // (Guard removed: We now allow generating proposals for already organized docs.
    // The conflict warning modal will trigger during the save step in bulkUpdatePaths.)

    // 3. Define the strict structured output schema
    const ProposalSchema = z.object({
      updates: z.array(
        z.object({
          documentId: z.string().describe('The exact ID of the document'),
          newPath: z
            .string()
            .describe(
              "The proposed folder path (e.g., 'Finance/Invoices', 'Recipes/Desserts'). Use '/' for nesting."
            )
        })
      )
    })

    // 4. Bind the injected model with structured output
    const llm = this.organizerModel.withStructuredOutput(ProposalSchema)

    // 5. Build the lightweight document payload (summaries + tags + current location)
    const docPayload = dbDocs.map((doc) => {
      const folderObj = doc.folder as any
      // Derive the full ancestor path so the LLM understands where this doc currently lives.
      // folder.path is the authoritative source (e.g. "testing/Chemistry/Exams");
      // semanticPath is the fallback for docs not yet assigned to a physical folder.
      const currentLocation =
        folderObj?.path ||
        (doc.semanticPath && doc.semanticPath !== '/' ? doc.semanticPath : null)

      return {
        id: doc._id.toString(),
        title: doc.title,
        summary: doc.summary,
        tags: doc.tags,
        type: doc.contentType || doc.fileType,
        cognitiveLoad: doc.cognitiveLoad,
        currentLocation // full path root→leaf, e.g. "testing/Chemistry/Exams" (null if unplaced)
      }
    })

    // 6. System prompt — the Librarian persona
    const systemPrompt = new SystemMessage(`
      ═══ ROLE ═══
      You are an elite digital librarian.

      ═══ CONTEXT ═══
      EXISTING FOLDER PATHS:
      ${existingPaths.length > 0 ? existingPaths.join('\n') : 'No existing folders. You have a blank slate.'}

      ═══ TASK ═══
      Organize the provided documents into a clean, hierarchical folder structure based on semantic content.

      ═══ RULES ═══
      1. STRONGLY PREFER organizing documents into existing paths if they match the semantic content.
      2. Invent new nested paths only if the topic is entirely new.
      3. Maximum 3 levels deep. Keep paths concise.
      4. Group similar documents together.
      5. CRITICAL: Return exactly one update for EVERY document ID. Do not skip any.
      6. CRITICAL: NEVER use "Random Files" — this name is reserved.
      7. Each document includes a "currentLocation" field — its FULL existing folder path (root → leaf,
         e.g. "testing/Chemistry/Exams"). Use this as strong prior context about the document's subject.
         Only propose a DIFFERENT path if the document's title, summary, and tags clearly indicate it
         belongs elsewhere. Do NOT reclassify a document based on the folder name alone.

      ═══ REMINDER ═══
      Every document MUST appear exactly once. Never use "Random Files". Reuse existing folders when possible.
      Respect "currentLocation" as ground truth unless semantic content clearly contradicts it.
    `)

    const humanPrompt = new HumanMessage(JSON.stringify(docPayload, null, 2))

    console.log(`[AI Organizer] Proposing folders for ${dbDocs.length} documents...`)

    // 7. Invoke the model and enrich the response with human-readable paths
    try {
      // ⏱️ 30s deadline: folder proposal with large batches can be slow.
      // Fail fast and let the error surface cleanly rather than hanging.
      const response = await llm.withConfig({ timeout: 30_000 }).invoke([systemPrompt, humanPrompt])

      const enrichedUpdates = response.updates.map((update: any) => {
        const doc = dbDocs.find((d) => d._id.toString() === update.documentId)
        let originalPath = doc?.title || update.documentId

        if (doc) {
          if (doc.semanticPath && doc.semanticPath !== '/') {
            originalPath = `${doc.semanticPath}/${doc.title}`
          } else if (doc.folder) {
            const folderObj = doc.folder as any
            const folderName = folderObj.path || folderObj.name
            if (folderName) {
              originalPath = `${folderName}/${doc.title}`
            }
          } else if (doc.originalClientPath && doc.originalClientPath !== doc.title) {
            originalPath = doc.originalClientPath
          }
        }

        return { ...update, title: doc?.title, originalPath }
      })

      return enrichedUpdates
    } catch (error: any) {
      if (error instanceof AppError) throw error
      if (
        error?.status === 429 ||
        error?.message?.includes('429') ||
        error?.message?.includes('rate limit') ||
        error?.message?.includes('quota') ||
        error?.message?.includes('Too Many Requests')
      ) {
        throw new AppError(
          'The AI service is temporarily unavailable. Please try again later.',
          429
        )
      }
      console.error('[FolderOrganizer] Proposal generation failed:', error)
      throw new AppError('AI folder organization failed. Please try again.', 500)
    }
  }

  // ==========================================
  // PHYSICAL FOLDER APPLICATION
  // ==========================================

  /**
   * Applies the AI-proposed folder structure to the database.
   * Uses an in-memory folder cache + atomic upserts to minimize DB round-trips.
   * Prunes empty ghost folders left behind after documents are moved.
   */
  async applyPhysicalFolders(userId: string, updates: { documentId: string; newPath: string }[]) {
    if (!updates || updates.length === 0) return

    // Pre-fetch old folder IDs so we can prune ghost folders after the move
    const documentIds = updates.map((u) => u.documentId).filter(Boolean)
    const docsToMove = await DocumentModel.find({ _id: { $in: documentIds }, user: userId }).select(
      'folder'
    )
    const oldFolderIds = [...new Set(docsToMove.map((d) => d.folder?.toString()).filter(Boolean))]

    // Pre-fetch all existing folders into an in-memory cache (O(1) lookups)
    const existingFolders = await Folder.find({ user: userId }).select('_id path')
    const folderCache = new Map<string, string>()
    existingFolders.forEach((folder) => {
      folderCache.set(folder.path, folder._id.toString())
    })

    const documentOperations = []

    // Process each AI proposal — build the folder path incrementally
    for (const update of updates) {
      let { documentId, newPath } = update
      if (!documentId || !newPath) continue

      // Hard logic guard: if AI hallucinates and uses "Random Files", force it to "Miscellaneous"
      if (newPath.toLowerCase().includes('random files')) {
        newPath = newPath.replace(/random files/gi, 'Miscellaneous')
      }

      const pathParts = newPath.split('/').filter((p) => p.trim() !== '')
      let currentParentId = null
      let accumulatedPath = ''

      for (const part of pathParts) {
        accumulatedPath = accumulatedPath ? `${accumulatedPath}/${part}` : part

        // Check the in-memory cache first before hitting the DB
        if (folderCache.has(accumulatedPath)) {
          currentParentId = folderCache.get(accumulatedPath)
          continue
        }

        // Atomic upsert: find the folder or create it if it doesn't exist
        const upsertedFolder = (await Folder.findOneAndUpdate(
          { name: part, user: userId, parentFolder: currentParentId },
          {
            $setOnInsert: {
              name: part,
              user: userId,
              parentFolder: currentParentId,
              path: accumulatedPath,
              isAIGenerated: true
            }
          },
          { upsert: true, returnDocument: 'after' }
        )) as any

        currentParentId = upsertedFolder._id.toString()
        folderCache.set(accumulatedPath, currentParentId)
      }

      // Queue the document update for bulk execution
      documentOperations.push({
        updateOne: {
          filter: { _id: documentId },
          update: {
            $set: {
              folder: currentParentId,
              semanticPath: newPath,
              isOrganized: true
            }
          }
        }
      })
    }

    // Execute all document updates in a single DB round-trip
    if (documentOperations.length > 0) {
      await DocumentModel.bulkWrite(documentOperations)
      console.log(
        `[Folder Organizer] Successfully applied ${documentOperations.length} folder updates via BulkWrite.`
      )
    }

    // Prune empty ghost folders left behind by moved documents
    if (oldFolderIds.length > 0) {
      for (const oldFolderId of oldFolderIds) {
        let currentId = oldFolderId
        while (currentId) {
          const docCount = await DocumentModel.countDocuments({ folder: currentId })
          const childCount = await Folder.countDocuments({ parentFolder: currentId })

          if (docCount === 0 && childCount === 0) {
            const folderToDelete = await Folder.findById(currentId)
            if (folderToDelete) {
              const parentId = folderToDelete.parentFolder?.toString()
              await Folder.findByIdAndDelete(currentId)
              console.log(`[Folder Organizer] Pruned empty ghost folder: ${folderToDelete.name}`)
              currentId = parentId
            } else {
              break
            }
          } else {
            break
          }
        }
      }
    }
  }
}

import { Router } from 'express'
import { protect } from '../../core/middlewares/auth.middleware'
import { validate } from '../../core/middlewares/validate.middleware'
import { checkTokenBudget } from '../../core/middlewares/token-budget.middleware'
import { uploadData } from './actions/media/upload-documents.action'
import { chatWithDocument } from './actions/ai/chat-with-document.action'
import { getDocumentChatHistory } from './actions/ai/get-document-chat-history.action'
import { reanalyzeDocument } from './actions/ai/reanalyze-document.action'
import { getDocumentStatuses } from './actions/ai/get-document-statuses.action'
import { streamDocumentStatuses } from './actions/ai/stream-document-statuses.action'

import {
  searchDocumentSchema,
  updateDocumentSchema,
  bulkDeleteSchema,
  bulkUpdateSemanticSchema,
  copyDocumentSchema
} from './document.schema'

import { getAllDocuments } from './actions/core/get-all-documents.action'
import { searchDocuments } from './actions/core/search-documents.action'
import { updateDocument } from './actions/core/update-document.action'
import { deleteDocument } from './actions/core/delete-document.action'
import { bulkUpdateSemanticPaths } from './actions/batch/bulk-update-semantic-paths.action'
import { bulkDeleteDocuments } from './actions/batch/bulk-delete-documents.action'
import { getDocumentById } from './actions/core/get-document-by-id.action'
import { serveDocumentFile } from './actions/media/serve-document-file.action'
import { getSuggestedFocus } from './actions/ai/get-suggested-focus.action'
import { downloadBulkZip } from './actions/media/download-bulk-zip.action'
import { copyDocument } from './actions/core/copy-document.action'

const router = Router()

// Protect all document routes so only logged-in users can access them
router.use(protect)

// ==========================================
// 🛡️ STATIC ROUTES (Must go BEFORE /:id)
// ==========================================

// Route: POST /api/documents/upload
// Upgraded to handle batch uploads! Expects an array of files under the key 'files' (max 5)
// Token budget is checked internally to skip analysis instead of blocking the upload
router.post('/upload', uploadData)

// Route: GET /api/documents/suggested-focus
// Returns the top-2 documents ranked by cognitiveLoad + recency + isUnread.
// Must be declared BEFORE /:id so Express doesn't treat 'suggested-focus' as an ID.
router.get('/suggested-focus', getSuggestedFocus)

// Route: GET /api/documents
router.get('/', getAllDocuments)

// 🔍 Route: GET /api/documents/search
// Validates query parameters (q, page, limit)
router.get('/search', validate(searchDocumentSchema), searchDocuments)

// 📡 Route: GET /api/documents/status/stream
// SSE stream endpoint to push real-time document aiStatus changes
router.get('/status/stream', streamDocumentStatuses)

// 📡 Route: GET /api/documents/status
// Lightweight endpoint for polling document aiStatus
router.get('/status', getDocumentStatuses)

// 📦 Route: POST /api/documents/download-bulk
// Downloads multiple documents and folders as a ZIP
router.post('/download-bulk', downloadBulkZip)

// 📁 Route: PUT /api/documents/bulk/semantic-paths
// Validates the array of updates before hitting the DB
router.put('/bulk/semantic-paths', validate(bulkUpdateSemanticSchema), bulkUpdateSemanticPaths)

// 🗑️ Route: DELETE /api/documents/bulk
// Validates the array of IDs before attempting to delete
router.delete('/bulk', validate(bulkDeleteSchema), bulkDeleteDocuments)

// ==========================================
// 🔄 DYNAMIC ROUTES (/:id)
// ==========================================

// Route: GET /api/documents/:id
router.get('/:id', getDocumentById)

// Route: GET /api/documents/:id/file
router.get('/:id/file', serveDocumentFile)

// 📋 Route: POST /api/documents/:id/copy
// Validates the targetFolderId before copying
router.post('/:id/copy', validate(copyDocumentSchema), copyDocument)

// Route: PUT /api/documents/:id
// Validates the update body (title, tags, cognitiveLoad, etc.)
router.put('/:id', validate(updateDocumentSchema), updateDocument)

// Route: DELETE /api/documents/:id
router.delete('/:id', deleteDocument)

// Route: POST /api/documents/:id/reanalyze
router.post('/:id/reanalyze', checkTokenBudget, reanalyzeDocument)

// ==========================================
// 💬 RAG CHAT ROUTES (Scoped to Document ID)
// ==========================================

import { chatRateLimiter } from '../../core/middlewares/chat-rate-limit.middleware'

// Route: GET /api/documents/:id/chat
router.get('/:id/chat', getDocumentChatHistory)

// Route: POST /api/documents/:id/chat
router.post('/:id/chat', chatRateLimiter, checkTokenBudget, chatWithDocument)

export default router

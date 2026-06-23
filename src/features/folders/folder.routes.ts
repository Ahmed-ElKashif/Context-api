import { Router } from 'express'
import { protect } from '../../core/middlewares/auth.middleware'
import { validate } from '../../core/middlewares/validate.middleware'
import { checkTokenBudget } from '../../core/middlewares/token-budget.middleware'
import { aiLogger } from '../../core/middlewares/ai-logger.middleware'

import { createFolderSchema, updateFolderSchema, moveFolderSchema, copyFolderSchema } from './folder.schema'

import { createFolder } from './actions/core/create-folder.action'
import { getFolderContents } from './actions/core/get-folder-contents.action'
import { updateFolder } from './actions/core/update-folder.action'
import { deleteFolder } from './actions/core/delete-folder.action'
import { getFolderTree } from './actions/core/get-folder-tree.action'
import { proposeSemanticFolders } from './actions/ai/propose-semantic-folders.action'
import { downloadFolderZip } from './actions/media/download-folder-zip.action'
import { moveFolder } from './actions/core/move-folder.action'
import { copyFolder } from './actions/core/copy-folder.action'

const router = Router()

// 🛡️ Apply authentication to all folder routes
router.use(protect)

// ==========================================
// 🛡️ STATIC ROUTES (Must go BEFORE /:id)
// ==========================================

// 📁 Create a folder (Validated)
router.post('/', validate(createFolderSchema), createFolder)

// 🤖 Propose semantic folder tree for ALL user documents (AI)
router.post('/propose', checkTokenBudget, aiLogger, proposeSemanticFolders)

// 🌳 Global Tree
router.get('/tree', getFolderTree)

// 🔍 Fetch Root directory
router.get('/', getFolderContents)

// ==========================================
// 🔄 DYNAMIC ROUTES (/:id or /:folderId)
// ==========================================

// 📦 Export a folder (and all contents) to a ZIP file
router.get('/:id/download', downloadFolderZip)

// 🚚 Move a folder (Validated)
router.patch('/:id/move', validate(moveFolderSchema), moveFolder)

// 📋 Copy a folder (Validated)
router.post('/:id/copy', validate(copyFolderSchema), copyFolder)

// ✏️ Update a folder (Name or Color) (Validated)
router.put('/:id', validate(updateFolderSchema), updateFolder)

// 🗑️ Delete a folder
router.delete('/:id', deleteFolder)

// 🔍 Fetch a specific Sub-folder
router.get('/:folderId', getFolderContents)

export default router

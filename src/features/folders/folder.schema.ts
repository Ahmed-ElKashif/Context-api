import { z } from 'zod'

// 🚫 OneDrive/Windows invalid character regex
const folderNameRegex = /^[^\\/:*?"<>|]+$/;

// 📁 Validate Folder Creation
export const createFolderSchema = z.object({
  body: z.object({
    name: z
      .string()
      .trim()
      .min(1, 'Folder name cannot be empty')
      .max(255, 'Folder name is too long')
      .regex(folderNameRegex, 'Folder name cannot contain \\ / : * ? " < > |'),
    // parentFolder can be a valid MongoID, null (for root), or just omitted entirely
    parentFolder: z.string().length(24, 'Invalid Parent Folder ID format').nullable().optional(),
    color: z.string().optional()
  })
})

// ✏️ Validate Folder Updates (Renaming or Moving)
export const updateFolderSchema = z.object({
  body: z.object({
    name: z
      .string()
      .trim()
      .min(1, 'Folder name cannot be empty')
      .max(255, 'Folder name is too long')
      .regex(folderNameRegex, 'Folder name cannot contain \\ / : * ? " < > |')
      .optional(),
    parentFolder: z.string().length(24, 'Invalid Parent Folder ID format').nullable().optional(),
    color: z.string().optional()
  })
})

// 🚚 Validate Folder Move
export const moveFolderSchema = z.object({
  body: z.object({
    targetParentFolderId: z.string().length(24, 'Invalid Parent Folder ID format').nullable().optional()
  })
})

// 📋 Validate Folder Copy
export const copyFolderSchema = z.object({
  body: z.object({
    targetParentFolderId: z.string().length(24, 'Invalid Parent Folder ID format').nullable().optional()
  })
})

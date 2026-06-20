import { DocumentModel, IDocument } from './document.model'
import Folder from '../folders/folder.model'
import { User } from '../users/user.model'
import axios from 'axios'
import { configureCloudinary } from '../../config/cloudinary'
import { EmbeddingService } from '../ai/search/vector.service'
import { ModelRegistry } from '../../config/models.registry'
import { AppError } from '../../core/errors/AppError'
import { ChatMessageModel } from '../ai/models/chat.model'
import { ComparisonRecordModel } from '../comparison/comparison-record.model'
import { ComparisonMessageModel } from '../comparison/comparison-chat.model'
import { FolderCacheService } from '../../core/services/folder-cache.service'

const cloudinary = configureCloudinary()

/**
 * Cloudinary stores images and PDFs under the 'image' resource type when uploaded with 'auto'.
 * Word documents and others are stored as 'raw'.
 * We must pass the correct resource_type to `destroy()` or the deletion silently fails.
 */
const VALID_FILE_TYPES = [
  'Image',
  'PDF',
  'Word',
  'Excel',
  'TextSnippet'
] as const;
type FileType = typeof VALID_FILE_TYPES[number];

const getResourceType = (fileType: string): 'image' | 'raw' => {
  if (!VALID_FILE_TYPES.includes(fileType as FileType)) {
    console.warn(`[Cloudinary] Unknown fileType: "${fileType}" — defaulting to raw`);
  }
  return fileType === 'Image' || fileType === 'PDF' ? 'image' : 'raw';
}

export class DocumentService {

  static async getAll(
    userId: string,
    filters: any,
    skip: number,
    limit: number,
    sortBy: string,
    sortOrder: 1 | -1
  ): Promise<{ documents: IDocument[]; totalDocuments: number }> {
    const query: any = { user: userId }

    if (filters.tags) query.tags = { $in: filters.tags }
    if (filters.fileType) query.fileType = filters.fileType
    if (filters.cognitiveLoad) query.cognitiveLoad = filters.cognitiveLoad

    // AI Semantic Folder Filter
    if (filters.semanticPath) {
      const folderName = filters.semanticPath.replace(/^\/+|\/+$/g, '')
      const escapedFolder = folderName.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
      query.semanticPath = { $regex: `^/?${escapedFolder}(/|$)`, $options: 'i' }
    }

    // Physical Client Folder Filter
    if (filters.originalClientPath) {
      const folderName = filters.originalClientPath.replace(/^\/+|\/+$/g, '')
      const escapedFolder = folderName.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
      query.originalClientPath = { $regex: `^/?${escapedFolder}(/|$)`, $options: 'i' }
    }

    const documents = await DocumentModel.find(query)
      .sort({ [sortBy]: sortOrder })
      .skip(skip)
      .limit(limit)
      .select('-extractedText -__v')

    const totalDocuments = await DocumentModel.countDocuments(query)

    return { documents, totalDocuments }
  }

  // 2. Search Text Indexes
  static async search(
    userId: string,
    q: string,
    skip: number,
    limit: number
  ): Promise<{ documents: IDocument[]; totalMatches: number }> {
    const searchQuery = {
      user: userId,
      $or: [
        { $text: { $search: q } },
        { title: { $regex: q, $options: 'i' } },
        { tags: { $regex: q, $options: 'i' } }
      ]
    }

    const documents = await DocumentModel.find(searchQuery, { score: { $meta: 'textScore' } })
      .sort({ score: { $meta: 'textScore' }, updatedAt: -1 })
      .skip(skip)
      .limit(limit)
      .select('-extractedText -__v')

    const totalMatches = await DocumentModel.countDocuments(searchQuery)

    return { documents, totalMatches }
  }

  // 3. Update Single Document
  static async updateById(
    userId: string,
    docId: string,
    updateData: Partial<IDocument>
  ): Promise<IDocument | null> {
    const document = await DocumentModel.findOne({ _id: docId, user: userId })
    if (!document) return null

    if (updateData.title) document.title = updateData.title
    if (updateData.tags) document.tags = updateData.tags
    if (updateData.cognitiveLoad) document.cognitiveLoad = updateData.cognitiveLoad
    if (updateData.semanticPath) document.semanticPath = updateData.semanticPath
    if (updateData.originalClientPath) document.originalClientPath = updateData.originalClientPath

    await document.save()

    // 🛠️ THE FIX 2: Update the parent folder's timestamp when a document is edited!
    if (document.folder) {
      await Folder.findByIdAndUpdate(document.folder, { updatedAt: new Date() })
    }

    return document
  }

  // 4. Bulk Update Semantic Paths
  static async bulkUpdatePaths(userId: string, updates: { documentId: string; newPath: string }[]) {
    // 🛠️ Check if any of these documents are already organized
    const documentIds = updates.map((u) => u.documentId)
    const alreadyOrganizedDocs = await DocumentModel.find({
      _id: { $in: documentIds },
      user: userId,
      isOrganized: true
    })

    if (alreadyOrganizedDocs.length > 0) {
      throw new AppError('One or more selected documents are already organized.', 400)
    }

    const bulkOps = updates.map((update) => ({
      updateOne: {
        filter: { _id: update.documentId, user: userId },
        update: { $set: { semanticPath: update.newPath, isOrganized: true } }
      }
    }))

    return await DocumentModel.bulkWrite(bulkOps)
  }

  // 5. Delete Single Document + Cloudinary Asset
  static async deleteById(userId: string, docId: string): Promise<boolean> {
    const document = await DocumentModel.findOne({ _id: docId, user: userId })
    if (!document) return false

    // ☁️ Delete from Cloudinary if asset exists
    if (document.cloudinaryPublicId) {
      const resourceType = getResourceType(document.fileType)
      await cloudinary.uploader.destroy(document.cloudinaryPublicId, {
        resource_type: resourceType
      })
    }

    // 🛠️ Store the folder ID before we delete the document
    const folderId = document.folder

    await document.deleteOne()

    // 🏃 Move heavy deletions to background task
    setImmediate(async () => {
      try {
        // 🗑️ Purge all semantic chunks from Vector Store
        await ModelRegistry.embeddingService.deleteDocumentChunks(docId, userId)

        // 🗑️ Delete associated chat history
        await ChatMessageModel.deleteMany({ documentId: docId, user: userId })

        // 🗑️ Cascade delete any comparison records referencing this document, plus their chats
        const comparisons = await ComparisonRecordModel.find({ 
          user: userId, 
          $or: [{ docIdA: docId }, { docIdB: docId }] 
        })
        if (comparisons.length > 0) {
          const compIds = comparisons.map(c => c._id)
          await ComparisonRecordModel.deleteMany({ _id: { $in: compIds } })
          await ComparisonMessageModel.deleteMany({ user: userId, $or: [{ docIdA: docId }, { docIdB: docId }] })
        }
      } catch (err) {
        console.error(`[Background Worker] Failed to cascade delete document ${docId}:`, err)
      }
    })

    // 🛠️ THE FIX 3: Update the parent folder's timestamp when a document is deleted!
    if (folderId) {
      const folder = await Folder.findByIdAndUpdate(folderId, { updatedAt: new Date() })
      
      // 🗑️ CLEANUP: Auto-delete "Random Files" folders if they become empty
      if (folder && folder.name.toLowerCase().startsWith('random files')) {
        const remainingDocs = await DocumentModel.countDocuments({ folder: folderId })
        const remainingFolders = await Folder.countDocuments({ parentFolder: folderId })
        if (remainingDocs === 0 && remainingFolders === 0) {
          await Folder.findByIdAndDelete(folderId)
          FolderCacheService.invalidateUser(userId)
        }
      }
    }

    // 🛠️ THE FIX: Clear lastActiveDocumentId if it matches the deleted document
    await User.updateOne(
      { _id: userId, lastActiveDocumentId: docId },
      { $unset: { lastActiveDocumentId: "" } }
    )

    return true
  }

  // 6. Bulk Delete Documents + Cloudinary Assets
  static async bulkDelete(userId: string, ids: string[]) {
    const query = { _id: { $in: ids }, user: userId }
    const documents = await DocumentModel.find(query)

    // ☁️ Delete each asset from Cloudinary in parallel
    await Promise.all(
      documents
        .filter((doc) => doc.cloudinaryPublicId)
        .map((doc) =>
          cloudinary.uploader.destroy(doc.cloudinaryPublicId!, {
            resource_type: getResourceType(doc.fileType)
          })
        )
    )

    // 🛠️ Collect all unique folder IDs that these documents belong to
    const folderIdsToUpdate = [
      ...new Set(documents.map((doc) => doc.folder).filter((id) => id !== null))
    ]

    const result = await DocumentModel.deleteMany(query)

    // 🏃 Move heavy deletions to background task
    setImmediate(async () => {
      try {
        // 🗑️ Purge all semantic chunks from Vector Store
        await ModelRegistry.embeddingService.deleteDocumentChunks(ids, userId)

        // 🗑️ Delete associated chat history
        await ChatMessageModel.deleteMany({ documentId: { $in: ids }, user: userId })

        // 🗑️ Cascade delete any comparison records referencing these documents
        const comparisons = await ComparisonRecordModel.find({ 
          user: userId, 
          $or: [{ docIdA: { $in: ids } }, { docIdB: { $in: ids } }] 
        })
        if (comparisons.length > 0) {
          const compIds = comparisons.map(c => c._id)
          await ComparisonRecordModel.deleteMany({ _id: { $in: compIds } })
          await ComparisonMessageModel.deleteMany({ user: userId, $or: [{ docIdA: { $in: ids } }, { docIdB: { $in: ids } }] })
        }
      } catch (err) {
        console.error(`[Background Worker] Failed to cascade bulk delete documents:`, err)
      }
    })

    // 🛠️ THE FIX 4: Update timestamps for all affected folders at once!
    if (folderIdsToUpdate.length > 0) {
      await Folder.updateMany(
        { _id: { $in: folderIdsToUpdate } },
        { $set: { updatedAt: new Date() } }
      )
      
      // 🗑️ CLEANUP: Auto-delete "Random Files" folders if they become empty
      const affectedFolders = await Folder.find({ _id: { $in: folderIdsToUpdate } })
      let cacheInvalidated = false
      for (const folder of affectedFolders) {
        if (folder.name.toLowerCase().startsWith('random files')) {
          const remainingDocs = await DocumentModel.countDocuments({ folder: folder._id })
          const remainingFolders = await Folder.countDocuments({ parentFolder: folder._id })
          if (remainingDocs === 0 && remainingFolders === 0) {
            await Folder.findByIdAndDelete(folder._id)
            cacheInvalidated = true
          }
        }
      }
      if (cacheInvalidated) FolderCacheService.invalidateUser(userId)
    }

    // 🛠️ THE FIX: Clear lastActiveDocumentId if any of the deleted documents were active
    await User.updateOne(
      { _id: userId, lastActiveDocumentId: { $in: ids } },
      { $unset: { lastActiveDocumentId: "" } }
    )

    return result
  }

  // 7. Get Document by ID (Full payload)
  static async getById(userId: string, docId: string): Promise<IDocument | null> {
    return await DocumentModel.findOne({ _id: docId, user: userId }).populate('folder', 'name')
  }

  // 8. Get Cloudinary URL for serving a file
  // The controller can redirect to this URL or return it — no proxying needed.
  static async getFilePath(userId: string, docId: string): Promise<string | null> {
    const document = await DocumentModel.findOne({ _id: docId, user: userId })
    if (!document || !document.cloudinaryUrl) return null
    return document.cloudinaryUrl
  }

  // 9. Get document statuses
  static async getStatuses(userId: string, ids: string[]) {
    return await DocumentModel.find({ _id: { $in: ids }, user: userId })
      .select('_id title aiStatus tags cognitiveLoad summary')
  }

  // 10. Bulk Zip Export
  static async exportBulkToZip(
    userId: string,
    documentIds: string[],
    folderIds: string[],
    archive: any
  ): Promise<void> {
    const documentsToZip: { doc: IDocument; relativePath: string }[] = [];

    // 1. Standalone documents
    if (documentIds && documentIds.length > 0) {
      const docs = await DocumentModel.find({ _id: { $in: documentIds }, user: userId });
      docs.forEach(doc => {
        documentsToZip.push({
          doc,
          relativePath: ''
        });
      });
    }

    // 2. Folders
    if (folderIds && folderIds.length > 0) {
      for (const folderId of folderIds) {
        const rootFolder = await Folder.findOne({ _id: folderId, user: userId });
        if (!rootFolder) continue;

        const escapedPath = rootFolder.path.replace(/[.*+?^${}()|[\\]\\\\]/g, '\\\\$&');
        const allFolders = await Folder.find({
          user: userId,
          path: { $regex: `^${escapedPath}(/|$)` }
        });

        const folderPathMap = new Map<string, string>();
        allFolders.forEach((f) => folderPathMap.set(f._id.toString(), f.path));

        const documents = await DocumentModel.find({
          user: userId,
          folder: { $in: allFolders.map((f) => f._id) }
        });

        const prefixToRemoveLength = rootFolder.path.length - rootFolder.name.length;

        documents.forEach(doc => {
          const fullFolderPath = folderPathMap.get(doc.folder!.toString()) || rootFolder.name;
          const relativeFolderPath = fullFolderPath.substring(prefixToRemoveLength);
          documentsToZip.push({
            doc,
            relativePath: relativeFolderPath
          });
        });
      }
    }

    const MAX_ZIP_FILES = 100;
    if (documentsToZip.length > MAX_ZIP_FILES) {
      throw new AppError(`Too many files selected (${documentsToZip.length}). The maximum allowed for a single ZIP export is ${MAX_ZIP_FILES}.`, 400);
    }

    if (documentsToZip.length === 0) {
      archive.append('No valid files found for export.', { name: 'empty_export_notice.txt' });
      return;
    }

    // Map to keep track of filenames in the root to avoid collisions
    const rootFileNames = new Set<string>();

    const BATCH_SIZE = 3;
    for (let i = 0; i < documentsToZip.length; i += BATCH_SIZE) {
      const batch = documentsToZip.slice(i, i + BATCH_SIZE);
      
      await Promise.all(batch.map(async ({ doc, relativePath }) => {
        let fileName = doc.title;
        const extMap: Record<string, string> = {
          PDF: '.pdf',
          Word: '.docx',
          Image: '.jpg',
          Excel: '.xlsx',
          TextSnippet: '.txt'
        };
        const extension = extMap[doc.fileType] || '';
        if (extension && !fileName.toLowerCase().endsWith(extension.toLowerCase())) {
          fileName += extension;
        }

        // Handle filename collisions in root
        if (!relativePath) {
          let originalName = fileName;
          let counter = 1;
          while (rootFileNames.has(fileName)) {
            const extMatch = originalName.match(/(\\.[^.]+)$/);
            if (extMatch) {
              fileName = originalName.replace(extMatch[1], ` (${counter})${extMatch[1]}`);
            } else {
              fileName = `${originalName} (${counter})`;
            }
            counter++;
          }
          rootFileNames.add(fileName);
        }

        // Avoid leading slash if relativePath is empty
        const zipFilePath = relativePath ? `${relativePath}/${fileName}` : fileName;

        if (doc.fileType === 'TextSnippet') {
          const content = doc.extractedText || '';
          archive.append(content, { name: zipFilePath });
          return;
        }

        if (!doc.cloudinaryUrl) return;

        try {
          const response = await axios({
            method: 'GET',
            url: doc.cloudinaryUrl,
            responseType: 'stream'
          });

          await new Promise<void>((resolve, reject) => {
            archive.append(response.data, { name: zipFilePath });
            response.data.on('end', () => resolve());
            response.data.on('error', (err: any) => reject(err));
          });
        } catch (err) {
          console.error(`[ZIP Export] Failed to stream ${doc.title}:`, err);
          archive.append(`Failed to download this file from the server.`, {
            name: `${zipFilePath}_error.txt`
          });
        }
      }));
    }
  }
}

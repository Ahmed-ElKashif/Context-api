import archiver from 'archiver';
import axios from 'axios';
import { DocumentModel } from '../documents/document.model';
import Folder from '../folders/folder.model';
import { AppError } from '../../core/errors/AppError';

export class ZipExportService {
  /**
   * Universal ZIP Export Engine
   * Exports a mixture of standalone documents and full folders (including subfolders) into a ZIP archive.
   * Handles cloud streaming and path collisions automatically.
   */
  static async exportToZip(
    userId: string,
    documentIds: string[],
    folderIds: string[],
    archive: archiver.Archiver
  ): Promise<void> {
    const documentsToZip: { doc: any; relativePath: string }[] = [];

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

        const pathStr = rootFolder.path || rootFolder.name || '';
        const escapedPath = pathStr.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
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

        const prefixToRemoveLength = pathStr.length - (rootFolder.name?.length || 0);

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

    const MAX_ZIP_FILES = 25;
    if (documentsToZip.length > MAX_ZIP_FILES) {
      throw new AppError(`Too many files selected (${documentsToZip.length}). The maximum allowed for a single ZIP export is ${MAX_ZIP_FILES}.`, 400);
    }

    if (documentsToZip.length === 0) {
      archive.append('No valid files found for export.', { name: 'empty_export_notice.txt' });
      return;
    }

    // Map to keep track of globally unique paths in the zip
    const usedZipPaths = new Set<string>();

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

        // Avoid leading slash if relativePath is empty
        let zipFilePath = relativePath ? `${relativePath}/${fileName}` : fileName;

        // Global collision handler
        let originalPath = zipFilePath;
        let counter = 1;
        while (usedZipPaths.has(zipFilePath)) {
          const extMatch = originalPath.match(/(\.[^.]+)$/);
          if (extMatch) {
            zipFilePath = originalPath.replace(extMatch[1], ` (${counter})${extMatch[1]}`);
          } else {
            zipFilePath = `${originalPath} (${counter})`;
          }
          counter++;
        }
        usedZipPaths.add(zipFilePath);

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

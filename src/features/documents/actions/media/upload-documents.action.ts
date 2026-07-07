import { Request, Response, NextFunction } from 'express'
import multer from 'multer'
import { uploadMemory } from '../../../../core/middlewares/upload.middleware'
import { UploadService } from '../../upload/upload.service'
import { AppError } from '../../../../core/errors/AppError'
import { FolderCacheService } from '../../../../core/services/folder-cache.service'
import { NotificationService } from '../../../../core/services/notification.service'

const handleUpload = uploadMemory.array('files', 5)

export const uploadData = (req: Request, res: Response, next: NextFunction): void => {
  handleUpload(req, res, async (err: any) => {
    if (err instanceof multer.MulterError) {
      if (err.code === 'LIMIT_UNEXPECTED_FILE') {
        return next(new AppError('You can only upload up to 5 files at a time.', 400))
      }
      return next(new AppError(`Upload error: ${err.message}`, 400))
    } else if (err) {
      return next(err)
    }

    try {
      const userId = req.user!._id
      const { title, fileType, extractedText, tags, clientPaths, targetFolderId, folderId } = req.body || {}
      const resolvedFolderId = targetFolderId || folderId

      if (fileType === 'TextSnippet') {
        if (!extractedText) {
          return next(new AppError('extractedText is required for TextSnippets', 400))
        }

        const snippet = await UploadService.uploadTextSnippet(userId, { title, extractedText, tags, targetFolderId: resolvedFolderId })
        const { warning, ...docData } = snippet
        
        FolderCacheService.invalidateUser(userId.toString())
        
        res.status(201).json({ success: true, count: 1, data: [docData], warning })

        // 🔔 Send Push Notification
        if ((req.user as any).fcmToken) {
          setImmediate(async () => {
            try {
              await NotificationService.sendToUser((req.user as any).fcmToken, {
                title: '✅ Upload Complete',
                body: `Your file "${title || 'Document'}" has been saved successfully!`,
                data: { type: 'UPLOAD_SUCCESS', screen: 'Home' }
              })
            } catch (err) {
              console.error('FCM Upload Notification Error:', err);
            }
          })
        }
        return
      }

      const files = (req.files as Express.Multer.File[]) || (req.file ? [req.file] : [])

      if (!files || files.length === 0) {
        return next(new AppError('Please upload at least one valid file', 400))
      }

      const parsedPaths: string[] = clientPaths
        ? Array.isArray(clientPaths) ? clientPaths : [clientPaths]
        : []

      const { createdDocs, skippedFiles, warning } = await UploadService.uploadPhysicalFiles(
        userId,
        files,
        tags,
        parsedPaths,
        resolvedFolderId
      )

      if (createdDocs.length === 0) {
        res.status(409).json({
          success: false,
          message: 'All uploaded files were duplicates and were skipped.',
          skippedFiles
        })
        return
      }
      
      FolderCacheService.invalidateUser(userId.toString())

      res.status(201).json({
        success: true,
        count: createdDocs.length,
        data: createdDocs,
        skippedCount: skippedFiles.length,
        skippedFiles,
        warning
      })

      // 🔔 Send Push Notification
      if ((req.user as any).fcmToken && createdDocs.length > 0) {
        setImmediate(async () => {
          try {
            await NotificationService.sendToUser((req.user as any).fcmToken, {
              title: '✅ Upload Complete',
              body: `Successfully uploaded ${createdDocs.length} file(s). Analysis is starting...`,
              data: { type: 'UPLOAD_SUCCESS', screen: 'Home' }
            })
          } catch (err) {
            console.error('FCM Upload Notification Error 2:', err);
          }
        })
      }
    } catch (error) {
      next(error)
    }
  })
}

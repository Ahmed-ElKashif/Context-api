import { Request, Response, NextFunction } from 'express'
import { ZipExportService } from '../../../export/zip-export.service'
import { FolderRepository } from '../../folder.repository'
import { AppError } from '../../../../core/errors/AppError'
import archiver from 'archiver'

const { ZipArchive } = require('archiver') as { ZipArchive: new (opts?: object) => archiver.Archiver }

export const downloadFolderZip = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const userId = req.user?._id?.toString() || (req as any).user?.id
    if (!userId) return next(new AppError('Unauthorized', 401))

    const folderId = req.params.id as string
    if (!folderId) {
      return next(new AppError('Folder ID is required', 400))
    }

    const rootFolder = await FolderRepository.findByIdAndUser(folderId, userId)
    if (!rootFolder) {
      return next(new AppError('Target folder not found.', 404))
    }

    res.setHeader('Content-Type', 'application/zip')
    res.setHeader('Content-Disposition', `attachment; filename="smart_folder_export.zip"`)

    const archive = new ZipArchive({
      zlib: { level: 9 }
    })

    archive.on('warning', (err) => {
      if (err.code === 'ENOENT') {
        console.warn('[ZIP Warning]', err)
      } else {
        throw err
      }
    })

    archive.on('error', (err) => {
      console.error('[ZIP Export Archiver Error]:', err)
      if (!res.headersSent) {
        next(err)
      } else {
        res.end()
      }
    })

    archive.pipe(res)

    await ZipExportService.exportToZip(userId, [], [folderId], archive)

    await archive.finalize()
  } catch (error) {
    console.error('[ZIP Export Error - Full Stack]:', error)
    if (res.headersSent) {
      console.error('[ZIP Export Error - Connection Terminated]:', error)
      res.end()
    } else {
      next(error)
    }
  }
}

import { Request, Response, NextFunction } from 'express'
import { AppError } from '../../../../core/errors/AppError'
import { ZipExportService } from '../../../export/zip-export.service'
import archiver from 'archiver'

const { ZipArchive } = require('archiver') as { ZipArchive: new (opts?: object) => archiver.Archiver }

// @route   POST /api/documents/download-bulk
export const downloadBulkZip = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const userId = req.user?._id?.toString()
    if (!userId) return next(new AppError('Unauthorized', 401))

    const { documentIds = [], folderIds = [] } = req.body

    if (documentIds.length === 0 && folderIds.length === 0) {
      return next(new AppError('No documents or folders selected for download', 400))
    }

    res.setHeader('Content-Type', 'application/zip')
    res.setHeader('Content-Disposition', `attachment; filename="context_bulk_export.zip"`)

    const archive = new ZipArchive({ zlib: { level: 9 } })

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

    await ZipExportService.exportToZip(userId, documentIds, folderIds, archive)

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

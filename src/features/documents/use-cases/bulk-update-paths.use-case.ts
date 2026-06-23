import { DocumentRepository } from '../document.repository'
import { AppError } from '../../../core/errors/AppError'

export class BulkUpdatePathsUseCase {
  static async execute(userId: string, updates: { documentId: string; newPath: string }[], force: boolean = false) {
    if (!force) {
      const documentIds = updates.map((u) => u.documentId)
      const alreadyOrganizedDocs = await DocumentRepository.findByFilter({
        _id: { $in: documentIds },
        user: userId,
        isOrganized: true
      })

      if (alreadyOrganizedDocs.length > 0) {
        throw new AppError('CONFLICT_ALREADY_ORGANIZED', 409)
      }
    }

    const bulkOps = updates.map((update) => ({
      updateOne: {
        filter: { _id: update.documentId, user: userId },
        update: { $set: { semanticPath: update.newPath, isOrganized: true } }
      }
    }))

    return await DocumentRepository.bulkWrite(bulkOps)
  }
}

import { configureCloudinary } from '../../config/cloudinary'
import { ModelRegistry } from '../../config/models.registry'
import { ChatMessageModel } from '../../features/ai/models/chat.model'
import { ComparisonRecordModel } from '../../features/comparison/comparison-record.model'
import { ComparisonMessageModel } from '../../features/comparison/comparison-chat.model'

const cloudinary = configureCloudinary()

export interface CloudinaryAsset {
  publicId: string
  resourceType: 'image' | 'raw'
}

export class ResourceCleanupService {
  /**
   * Fire-and-forget method to clean up all associated artifacts of documents in the background.
   * This decouples heavy operations (CDN calls, Vector DB calls, massive Mongo cascades) from the main request thread.
   */
  static triggerDocumentCleanup(
    userId: string,
    docIds: string[],
    cloudinaryAssets: CloudinaryAsset[]
  ) {
    if (docIds.length === 0 && cloudinaryAssets.length === 0) return;

    setImmediate(async () => {
      try {
        // 1. Delete from Cloudinary (Parallel)
        if (cloudinaryAssets.length > 0) {
          await Promise.allSettled(
            cloudinaryAssets.map((asset) =>
              cloudinary.uploader.destroy(asset.publicId, {
                resource_type: asset.resourceType
              })
            )
          )
        }

        if (docIds.length > 0) {
          // 2. Purge semantic chunks from Vector Store
          await ModelRegistry.embeddingService.deleteDocumentChunks(docIds, userId)

          // 3. Delete associated chat history
          await ChatMessageModel.deleteMany({ documentId: { $in: docIds }, user: userId })

          // 4. Cascade delete any comparison records referencing these documents
          const comparisons = await ComparisonRecordModel.find({ 
            user: userId, 
            $or: [{ docIdA: { $in: docIds } }, { docIdB: { $in: docIds } }] 
          })
          
          if (comparisons.length > 0) {
            const compIds = comparisons.map(c => c._id)
            await ComparisonRecordModel.deleteMany({ _id: { $in: compIds } })
            await ComparisonMessageModel.deleteMany({ user: userId, $or: [{ docIdA: { $in: docIds } }, { docIdB: { $in: docIds } }] })
          }
        }
      } catch (err) {
        console.error(`[ResourceCleanupWorker] Failed to cascade delete artifacts:`, err)
      }
    })
  }
}

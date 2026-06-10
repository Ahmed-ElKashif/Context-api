import mongoose from 'mongoose';
import dotenv from 'dotenv';
import { ChunkModel } from './src/features/documents/chunk.model';
import { DocumentModel } from './src/features/documents/document.model';

dotenv.config();

mongoose.connect(process.env.MONGO_URI as string).then(async () => {
  try {
    const allChunks = await ChunkModel.aggregate([
      { $group: { _id: { documentId: "$documentId", userId: "$userId" }, count: { $sum: 1 } } }
    ]);
    
    console.log(`Found ${allChunks.length} distinct documentIds in chunks.`);
    
    let orphanedCount = 0;
    for (const group of allChunks) {
      const docExists = await DocumentModel.exists({ _id: group._id.documentId });
      if (!docExists) {
        console.log(`Deleting orphaned chunk group for documentId: ${group._id.documentId}, userId: ${group._id.userId} (${group.count} chunks)`);
        await ChunkModel.deleteMany({ documentId: group._id.documentId, userId: group._id.userId });
        orphanedCount += group.count;
      }
    }
    console.log(`Successfully deleted ${orphanedCount} orphaned chunks.`);
  } catch (err) {
    console.error(err);
  }
  process.exit(0);
});

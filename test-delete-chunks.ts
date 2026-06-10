import mongoose from 'mongoose';
import dotenv from 'dotenv';
import { ChunkModel } from './src/features/documents/chunk.model';

dotenv.config();

mongoose.connect(process.env.MONGO_URI as string).then(async () => {
  try {
    const countBefore = await ChunkModel.countDocuments();
    console.log('Total chunks before:', countBefore);
    
    // Pick a document to delete chunks for
    const chunk = await ChunkModel.findOne({});
    if (!chunk) {
      console.log('No chunks found.');
      process.exit(0);
    }
    
    const docId = chunk.documentId;
    const userId = chunk.userId;
    console.log(`Deleting chunks for documentId: ${docId}, userId: ${userId}`);
    
    const result = await ChunkModel.deleteMany({
      documentId: docId,
      userId: userId
    });
    
    console.log('Delete result:', result);
    
    const countAfter = await ChunkModel.countDocuments();
    console.log('Total chunks after:', countAfter);
  } catch (err) {
    console.error(err);
  }
  process.exit(0);
});

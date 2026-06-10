import mongoose from 'mongoose';
import dotenv from 'dotenv';
import { ChunkModel } from './src/features/documents/chunk.model';

dotenv.config();

mongoose.connect(process.env.MONGO_URI as string).then(async () => {
  try {
    const objectIds = [new mongoose.Types.ObjectId('6a16de6b1011219a031ed951')];
    console.log("Searching for documentId:", objectIds[0], "type:", typeof objectIds[0], "constructor:", objectIds[0].constructor.name);
    
    // Test count before delete
    const count = await ChunkModel.countDocuments({ documentId: { $in: objectIds } });
    console.log("Count with ObjectId:", count);
    
    const countString = await ChunkModel.countDocuments({ documentId: { $in: ['6a16de6b1011219a031ed951'] } });
    console.log("Count with String:", countString);

    const deleteRes = await ChunkModel.deleteMany({ documentId: { $in: objectIds } });
    console.log("Delete result:", deleteRes);

    const countAfter = await ChunkModel.countDocuments({ documentId: { $in: objectIds } });
    console.log("Count after delete:", countAfter);

  } catch (err) {
    console.error(err);
  }
  process.exit(0);
});

import mongoose from 'mongoose';
import dotenv from 'dotenv';
dotenv.config();

mongoose.connect(process.env.MONGO_URI as string).then(async () => {
  const db = mongoose.connection.db;
  if (!db) {
      console.log('No db');
      process.exit(1);
  }
  const chunks = await db.collection('documentchunks').findOne({});
  console.log('documentId type:', typeof chunks!.documentId);
  console.log('documentId constructor:', chunks!.documentId.constructor.name);
  console.log('userId type:', typeof chunks!.userId);
  console.log('userId constructor:', chunks!.userId.constructor.name);
  process.exit(0);
}).catch(err => {
    console.error(err);
    process.exit(1);
});

import mongoose from 'mongoose'
import dotenv from 'dotenv'
import { ChunkModel } from '../features/documents/chunk.model'
import { DocumentModel } from '../features/documents/document.model'

dotenv.config()

/**
 * Migration Script: Clear Old Embeddings
 *
 * Switching from text-embedding-3-small (1536D) to Nova Multimodal Embeddings (1024D)
 * requires a complete wipe of the existing vector chunks.
 *
 * This script:
 * 1. Deletes all chunks from the `chunks` collection.
 * 2. Resets the `aiStatus` of all 'Analyzed' documents back to 'Pending'.
 * 3. Instructs the system that they need to be re-embedded.
 *
 * IMPORTANT:
 * After running this script, you must manually update the `vector_index` in MongoDB Atlas:
 * Change `numDimensions` from 1536 to 1024.
 *
 * Run via:
 * npx ts-node src/scripts/migrate-vector-chunks.ts
 */
async function runMigration() {
  try {
    console.log('🔌 Connecting to MongoDB...')
    await mongoose.connect(process.env.MONGO_URI!)
    console.log('✅ Connected.')

    console.log('🗑️  Deleting all existing chunks...')
    const deleteResult = await ChunkModel.deleteMany({})
    console.log(`✅ Deleted ${deleteResult.deletedCount} chunks.`)

    console.log('🔄 Resetting Analyzed documents to Pending...')
    const updateResult = await DocumentModel.updateMany(
      { aiStatus: 'Analyzed' },
      { $set: { aiStatus: 'Pending' } }
    )
    console.log(`✅ Reset ${updateResult.modifiedCount} documents.`)

    console.log('\n🎉 Migration Complete!')
    console.log('⚠️  CRITICAL NEXT STEP:')
    console.log('Go to MongoDB Atlas UI -> Search Indexes -> Edit vector_index')
    console.log('Update "numDimensions" from 1536 to 1024.')
    
    process.exit(0)
  } catch (error) {
    console.error('❌ Migration failed:', error)
    process.exit(1)
  }
}

runMigration()

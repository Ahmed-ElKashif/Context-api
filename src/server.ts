import 'dotenv/config'
import app from './app'
import { connectDB } from './config/db'
import { ModelRegistry } from './config/models.registry'
// TODO (future microservice): Redis/BullMQ workers disabled — uncomment when extracting AI folder into its own service
// import './core/queue/ai-worker'
import { initFirebase } from './config/firebase.config'
// import { scheduleReEngagement } from './core/queue/notification.queue'

// Connect to MongoDB
connectDB()

// Initialize all AI model instances (SRP: no model construction inside service methods)
ModelRegistry.initialize()



// Initialize Firebase
initFirebase()

// Schedule Notifications (Cron Jobs) — disabled until Redis microservice is ready
// scheduleReEngagement().catch(err => {
//   console.error('Failed to schedule re-engagement:', err)
// })
// Background workers disabled for presentation (direct execution used instead)
// import './core/queue/ai-worker'

const PORT = process.env.PORT || 5000

app.listen(PORT, () => {
  console.log(`Server running in ${process.env.NODE_ENV} mode on port ${PORT}`)
})


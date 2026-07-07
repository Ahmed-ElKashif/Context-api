import { Queue, Worker } from 'bullmq';
import IORedis from 'ioredis';
import { User } from '../../features/users/user.model';
import { NotificationService } from '../services/notification.service';
import { getMessaging } from '../../config/firebase.config';

const connection: any = process.env.REDIS_URL 
  ? new IORedis(process.env.REDIS_URL, { maxRetriesPerRequest: null })
  : {
      host: process.env.REDIS_HOST || 'localhost',
      port: parseInt(process.env.REDIS_PORT || '6379', 10),
      password: process.env.REDIS_PASSWORD || undefined
    };

export const notificationQueue = new Queue('notifications', { connection });

notificationQueue.on('error', (err) => {
  console.error(`[NotificationQueue] Redis connection error:`, err.message);
});

export const notificationWorker = new Worker('notifications', async (job) => {
  if (job.name === 're-engagement') {
    try {
      const users = await User.find({ 
        fcmToken: { $exists: true, $ne: null },
        notificationsEnabled: true 
      }).select('fcmToken fullName');

      if (users.length === 0) return;

      const tokens = users.map(u => u.fcmToken as string).filter(Boolean);
      
      const message = {
        tokens,
        notification: {
          title: '✨ Suggested Focus Ready!',
          body: 'We have prepared a personalized focus session for you based on your documents. Open the app to start.',
        },
        data: { type: 'RE_ENGAGEMENT', screen: 'Home' }
      };

      if (tokens.length > 0) {
        const response = await getMessaging().sendEachForMulticast(message as any);
        console.log(`[NotificationWorker] Sent re-engagement notifications. Success: ${response.successCount}, Failed: ${response.failureCount}`);
      }
    } catch (error) {
      console.error('[NotificationWorker] Error running re-engagement job:', error);
    }
  }
}, { connection });

export const scheduleReEngagement = async () => {
  await notificationQueue.add(
    're-engagement',
    {},
    { 
      repeat: { every: 8 * 60 * 60 * 1000 },
      jobId: 're-engagement-recurring'
    }
  );
  console.log('[NotificationQueue] Scheduled 8-hour re-engagement job');
};

/**
 * Runs the re-engagement job IMMEDIATELY — for testing purposes only.
 * Call via POST /api/users/test-reengagement
 */
export const triggerReEngagementNow = async (): Promise<{ successCount: number; failureCount: number }> => {
  const users = await User.find({
    fcmToken: { $exists: true, $ne: null },
    notificationsEnabled: true
  }).select('fcmToken fullName');

  if (users.length === 0) return { successCount: 0, failureCount: 0 };

  const tokens = users.map(u => u.fcmToken as string).filter(Boolean);

  const message = {
    tokens,
    notification: {
      title: '✨ Suggested Focus Ready!',
      body: 'We have prepared a personalized focus session for you based on your documents. Open the app to start.',
    },
    data: { type: 'RE_ENGAGEMENT', screen: 'Home' }
  };

  const response = await getMessaging().sendEachForMulticast(message as any);
  console.log(`[NotificationWorker] [TEST] Re-engagement sent. Success: ${response.successCount}, Failed: ${response.failureCount}`);
  return { successCount: response.successCount, failureCount: response.failureCount };
};

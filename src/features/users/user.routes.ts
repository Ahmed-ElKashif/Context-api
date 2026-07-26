import { Router } from 'express';
import { 
  getUserProfile, 
  updateUserProfile, 
  uploadUserAvatar, 
  getUserSettings,
  saveFCMToken
} from './user.controller';

import { protect } from '../../core/middlewares/auth.middleware';
import { uploadMemory } from '../../core/middlewares/upload.middleware';
// TODO (future): Redis/BullMQ test route disabled — re-enable when microservice is ready
// import { triggerReEngagementNow } from '../../core/queue/notification.queue';
// import { Request, Response, NextFunction } from 'express'; // re-enable with test route

const router = Router();

router.use(protect);

router.get('/profile', getUserProfile);
router.patch('/profile', updateUserProfile);
router.post('/avatar', uploadMemory.single('avatar'), uploadUserAvatar);
router.get('/settings', getUserSettings);
router.post('/fcm-token', saveFCMToken);

// 🧪 TEST ONLY: Trigger re-engagement notification immediately (disabled — requires Redis)
// router.post('/test-reengagement', async (req: Request, res: Response, next: NextFunction) => {
//   try {
//     const result = await triggerReEngagementNow();
//     res.json({ success: true, message: 'Re-engagement notification sent', ...result });
//   } catch (err) {
//     next(err);
//   }
// });

export default router; 
import { getMessaging } from '../../config/firebase.config';

export const NotificationService = {
  /**
   * Send a Push Notification to a specific user via FCM Token
   */
  sendToUser: async (fcmToken: string, payload: {
    title: string;
    body: string;
    data?: Record<string, string>;
  }) => {
    try {
      const message = {
        token: fcmToken,
        notification: {
          title: payload.title,
          body: payload.body,
        },
        data: payload.data || {},
        android: {
          priority: 'high' as const,
          notification: {
            channelId: 'default',
            priority: 'max' as const,
          }
        },
        apns: {
          payload: {
            aps: {
              sound: 'default',
              badge: 1,
            }
          }
        }
      };

      const response = await getMessaging().send(message);
      console.log('Successfully sent message:', response);
      return response;
    } catch (error) {
      console.error('Error sending FCM message:', error);
      throw error;
    }
  }
};

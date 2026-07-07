import { initializeApp, cert, App } from 'firebase-admin/app';
import { getMessaging as _getMessaging } from 'firebase-admin/messaging';

let app: App;

export const initFirebase = () => {
  if (!app) {
    app = initializeApp({
      credential: cert({
        projectId: process.env.FIREBASE_PROJECT_ID as string,
        clientEmail: process.env.FIREBASE_CLIENT_EMAIL as string,
        privateKey: process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, '\n') as string,
      }),
    });
    console.log('🔥 Firebase Admin initialized successfully');
  }
  return app;
};

export const getMessaging = () => _getMessaging(app);

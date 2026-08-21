import admin from 'firebase-admin';
import dotenv from 'dotenv';

dotenv.config();

// Usually, we would parse a JSON service account key from env
// For development without a key, we'll initialize with default credentials if available,
// or wait for the user to provide the service account.
// We'll leave a placeholder for the service account path or object.

// const serviceAccount = JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT);

// admin.initializeApp({
//   credential: admin.credential.cert(serviceAccount)
// });

// Fallback for local development if not properly configured yet
try {
  admin.initializeApp();
  console.log("Firebase Admin initialized successfully.");
} catch (error) {
  console.error("Firebase Admin initialization error", error);
}

import { getFirestore } from 'firebase-admin/firestore';
import { getAuth } from 'firebase-admin/auth';

export const db = getFirestore();
export const auth = getAuth();

export default admin;

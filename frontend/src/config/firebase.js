import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';

const firebaseConfig = {
  apiKey: "AIzaSyDVdxMD3PXUsjVGoOOJOHJsTgAGR44QuMM",
  authDomain: "project-management-4bbdb.firebaseapp.com",
  projectId: "project-management-4bbdb",
  storageBucket: "project-management-4bbdb.firebasestorage.app",
  messagingSenderId: "75920160637",
  appId: "1:75920160637:web:32657dc69ec76717803e14"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);

export default app;

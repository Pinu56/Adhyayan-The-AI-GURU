
import { initializeApp, getApps } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  projectId: "adhyayan-xljvx",
  appId: "1:353667064533:web:0281c33803fd2db34cf85c",
  storageBucket: "adhyayan-xljvx.firebasestorage.app",
  apiKey: "AIzaSyCogAx0P757BTzy4mChaZFBAATg-yJWZfs",
  authDomain: "adhyayan-xljvx.firebaseapp.com",
  messagingSenderId: "353667064533",
};

// Initialize Firebase
let app;
if (!getApps().length) {
  app = initializeApp(firebaseConfig);
} else {
  app = getApps()[0];
}

const auth = getAuth(app);
const db = getFirestore(app);

export { auth, db };

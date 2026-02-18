import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider } from 'firebase/auth';
import { getDatabase } from 'firebase/database';

const firebaseConfig = {
  apiKey: "AIzaSyA6DW-Ct851zwPBDL2JFPG7tUFCI6CYX1c",
  authDomain: "proproject-9045a.firebaseapp.com",
  databaseURL: "https://proproject-9045a-default-rtdb.asia-southeast1.firebasedatabase.app/",
  projectId: "proproject-9045a",
  storageBucket: "proproject-9045a.appspot.com",
  messagingSenderId: "299828325159",
  appId: "1:299828325159:web:d0681a6fef8bbd34255702"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getDatabase(app);
export const googleProvider = new GoogleAuthProvider();
export default app;

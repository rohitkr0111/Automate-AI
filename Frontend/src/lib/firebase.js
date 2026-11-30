// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: "automate-ai-fce20.firebaseapp.com",
  projectId: "automate-ai-fce20",
  storageBucket: "automate-ai-fce20.firebasestorage.app",
  messagingSenderId: "800954938230",
  appId: "1:800954938230:web:5d7d7511ee672a0dff8057"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export const auth= getAuth(app);
export const googleProvider = new GoogleAuthProvider();

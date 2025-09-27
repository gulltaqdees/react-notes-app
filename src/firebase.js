// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCHnaA_m0CgJTrYLhSxD46RNZXgr_kkE7w",
  authDomain: "focuspad-4884c.firebaseapp.com",
  projectId: "focuspad-4884c",
  storageBucket: "focuspad-4884c.firebasestorage.app",
  messagingSenderId: "561141805171",
  appId: "1:561141805171:web:c541a072f38d65b6963a06"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);

export default app;

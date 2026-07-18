// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyB0-gGaI8kZpYFIiuLwlw7X9Rk48MTJwLk",
  authDomain: "findora-24b80.firebaseapp.com",
  projectId: "findora-24b80",
  storageBucket: "findora-24b80.firebasestorage.app",
  messagingSenderId: "857306665193",
  appId: "1:857306665193:web:a877fc7d03401be64da078"
};

 
// Initialize Firebase
const app = initializeApp(firebaseConfig);
// Initialize Authentication
export const auth = getAuth(app);

export const db = getFirestore(app);

export default app;
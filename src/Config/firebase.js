// src/firebase.js
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

// Your Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyD0bnmc07wAlx83G_idANqhjpVehXgZls4",
  authDomain: "rockfort-b8880.firebaseapp.com",
  projectId: "rockfort-b8880",
  storageBucket: "rockfort-b8880.firebasestorage.app", // Corrected
  messagingSenderId: "37097241333",
  appId: "1:37097241333:web:4b7d065fbb2b045deda3bc",
  measurementId: "G-YW0KDPGC0W",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize services
export const auth = getAuth(app); // Firebase Auth
export const db = getFirestore(app); // Firestore DB
export const storage = getStorage(app); // Firebase Storage

export default app;

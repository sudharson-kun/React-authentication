// src/firebase.js
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getAnalytics } from "firebase/analytics";

const firebaseConfig = {
  apiKey: "AIzaSyDxBCnrt5_IMlhzN2JjiIL-DVVAIjJZsco",
  authDomain: "react-internproj.firebaseapp.com",
  projectId: "react-internproj",
  storageBucket: "react-internproj.firebasestorage.app",
  messagingSenderId: "136204889713",
  appId: "1:136204889713:web:fbdd1b50384cb31d0875d0",
  measurementId: "G-1397RV24KT"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// ✅ Initialize Authentication
export const auth = getAuth(app);

// (optional) Analytics
const analytics = getAnalytics(app);

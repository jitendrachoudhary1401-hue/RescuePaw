
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// Configuration with safe environment variable access and hardcoded fallbacks
// to prevent "Missing App configuration value" or "Cannot read properties of undefined" errors.
const firebaseConfig = {
  apiKey: (import.meta as any).env?.VITE_FIREBASE_API_KEY || "AIzaSyBBF2mpiONIuO40xrZtQXl8lcHIBU72TuA",
  authDomain: (import.meta as any).env?.VITE_FIREBASE_AUTH_DOMAIN || "rescuepaw-98129.firebaseapp.com",
  projectId: (import.meta as any).env?.VITE_FIREBASE_PROJECT_ID || "rescuepaw-98129",
  storageBucket: (import.meta as any).env?.VITE_FIREBASE_STORAGE_BUCKET || "rescuepaw-98129.firebasestorage.app",
  messagingSenderId: (import.meta as any).env?.VITE_FIREBASE_MESSAGING_SENDER_ID || "185997961723",
  appId: (import.meta as any).env?.VITE_FIREBASE_APP_ID || "1:185997961723:web:84ba34b9a0482c55f9035e",
  measurementId: (import.meta as any).env?.VITE_FIREBASE_MEASUREMENT_ID || "G-GNR76JYE3E"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const auth = getAuth(app);
const db = getFirestore(app);

export { app, analytics, auth, db };

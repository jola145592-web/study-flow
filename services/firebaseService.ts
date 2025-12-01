// services/firebaseService.ts
// This file contains the logic for Firebase integration.
// Currently, it defaults to LocalStorage for demonstration purposes.

/**
 * FIREBASE SETUP INSTRUCTIONS:
 * 1. Go to console.firebase.google.com and create a project.
 * 2. Enable "Authentication" (Email/Password).
 * 3. Enable "Firestore Database".
 * 4. Copy your firebaseConfig object below.
 * 5. Install firebase: `npm install firebase`
 * 6. Uncomment the imports and initialization code.
 */

/*
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_PROJECT_ID.appspot.com",
  messagingSenderId: "YOUR_SENDER_ID",
  appId: "YOUR_APP_ID"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
*/

// --- MOCK IMPLEMENTATION (LocalStorage) ---

export const saveToStorage = <T>(key: string, data: T) => {
  try {
    localStorage.setItem(`studyflow_${key}`, JSON.stringify(data));
  } catch (error) {
    console.error("Error saving to local storage", error);
  }
};

export const getFromStorage = <T>(key: string, defaultValue: T): T => {
  try {
    const item = localStorage.getItem(`studyflow_${key}`);
    return item ? JSON.parse(item) : defaultValue;
  } catch (error) {
    console.error("Error reading from local storage", error);
    return defaultValue;
  }
};

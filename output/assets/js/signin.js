import { initializeApp } from "https://www.gstatic.com/firebasejs/11.6.0/firebase-app.js";

import {
  getFirestore,
  collection,
  addDoc,
  serverTimestamp
} from "https://www.gstatic.com/firebasejs/11.6.0/firebase-firestore.js";

import {
  getAuth,
  signInAnonymously
} from "https://www.gstatic.com/firebasejs/11.6.0/firebase-auth.js";

// Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBF5bOtNXkZCv9A9Iuv-cpKqq9Cuvp9MFM",
  authDomain: "matchinggame-e6e17.firebaseapp.com",
  projectId: "matchinggame-e6e17",
  storageBucket: "matchinggame-e6e17.firebasestorage.app",
  messagingSenderId: "944703435863",
  appId: "1:944703435863:web:496dce17e78e2fa58a5f12"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firestore
const db = getFirestore(app);

// Initialize Authentication
export const auth = getAuth(app);

// Sign in anonymously
const userCredential = await signInAnonymously(auth);
const userId = userCredential.user.uid;

console.log("Firebase authentication successful!");

// Save game score
export async function saveScore(username, seconds, matches, mismatches) {

  const gameData = {
    username: username,
    userId: userId,
    score: seconds,
    timeRemaining: seconds,
    matches: matches,
    mismatches: mismatches,
    createdAt: serverTimestamp()
  };

  try {
    await addDoc(collection(db, "game_scores"), gameData);

    console.log("Score successfully saved!");

  } catch (error) {
    console.error("Error saving score:", error);
    throw error;
  }
}

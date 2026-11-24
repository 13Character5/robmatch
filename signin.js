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
    // Import the functions you need from the SDKs you need
    import { initializeApp } from "firebase/app";
    import { getAnalytics } from "firebase/analytics";
    // TODO: Add SDKs for Firebase products that you want to use
    // https://firebase.google.com/docs/web/setup#available-libraries

    // Your web app's Firebase configuration
    // For Firebase JS SDK v7.20.0 and later, measurementId is optional
    const firebaseConfig = {
      apiKey: "AIzaSyBF5bOtNXkZCv9A9Iuv-cpKqq9Cuvp9MFM",
      authDomain: "matchinggame-e6e17.firebaseapp.com",
      projectId: "matchinggame-e6e17",
      storageBucket: "matchinggame-e6e17.firebasestorage.app",
      messagingSenderId: "944703435863",
      appId: "1:944703435863:web:496dce17e78e2fa58a5f12",
      measurementId: "G-QWJDNJWNJE"
    };

    // Initialize Firebase
    const app = initializeApp(firebaseConfig);
    const analytics = getAnalytics(app);



    // Initialize Firestore
    const db = getFirestore(app);

    // Initialize Authentication
    const auth = getAuth(app);

    // Sign in anonymously
    const userCredential = await signInAnonymously(auth);

    const userId = userCredential.user.uid;
  async  function saveScore() {
      const score = seconds;
      const gameData = {
        userId: userId,
        score: score,
        timeRemaining: seconds,
        matches: matches,
        mismatches: mismatches,
        createdAt: serverTimestamp()

      };
      try {
         await addDoc(
          collection(db, "game_scores"),
          gameData
        );
        console.log("Score successfully saved!");
      } catch (error) {
        console.error("Error saving score:", error);
        throw error;
      }
    }
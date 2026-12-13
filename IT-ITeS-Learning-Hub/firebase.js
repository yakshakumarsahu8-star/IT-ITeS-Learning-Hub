
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.5/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.12.5/firebase-auth.js";

// Your Firebase Configuration
const firebaseConfig = {
  apiKey: "AIzaSyCh7C8lYvRLqFipsFTEcwQPshs3_9qqYPA",
  authDomain: "it-ites-learning-hub.firebaseapp.com",
  projectId: "it-ites-learning-hub",
  storageBucket: "it-ites-learning-hub.firebasestorage.app",
  messagingSenderId: "604875306131",
  appId: "1:604875306131:web:0c5a6b5ae22e1e49764966",
  measurementId: "G-6TMHGNHNXQ"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Authentication
export const auth = getAuth(app);

console.log("Firebase Connected Successfully!");

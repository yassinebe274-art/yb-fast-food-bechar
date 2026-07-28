// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBqKHMC6jltH56-vfcsTqZHh0KOVZaWuZY",
  authDomain: "fast-food-bechar.firebaseapp.com",
  projectId: "fast-food-bechar",
  storageBucket: "fast-food-bechar.firebasestorage.app",
  messagingSenderId: "246283971912",
  appId: "1:246283971912:web:72f82ef7d6839ef89b177d",
  measurementId: "G-03Y3TC5YLN"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

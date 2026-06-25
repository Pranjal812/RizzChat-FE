// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCXFBSOq_LW28b1p2fqSOoW2YN4hOCcWe4",
  authDomain: "auth-25-04-2006.firebaseapp.com",
  projectId: "auth-25-04-2006",
  storageBucket: "auth-25-04-2006.firebasestorage.app",
  messagingSenderId: "1020057845257",
  appId: "1:1020057845257:web:5dce44bfa5c74c121982d8",
  measurementId: "G-WQF0F129SS"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);


export default app;
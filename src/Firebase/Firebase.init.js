// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAB12lNxh7bd7ir8yKmV6LFchoOT8g5ehU",
  authDomain: "email-password-auth-afd01.firebaseapp.com",
  projectId: "email-password-auth-afd01",
  storageBucket: "email-password-auth-afd01.firebasestorage.app",
  messagingSenderId: "907690534303",
  appId: "1:907690534303:web:5918e946fd84bc0f02c9aa",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);

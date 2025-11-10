// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from 'firebase/storage';

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBfRqKnEn4u5P1Q21-KX4QzWEDoDt-Zi0M",
  authDomain: "foodie-app-402f1.firebaseapp.com",
  projectId: "foodie-app-402f1",
  storageBucket: "foodie-app-402f1.firebasestorage.app",
  messagingSenderId: "248642270473",
  appId: "1:248642270473:web:d8364abf990fd96e0b0fd8",
  measurementId: "G-P37BCJM1NR"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);

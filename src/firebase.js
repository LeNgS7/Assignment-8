// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import {getAuth} from "firebase/auth";
import {getFirestore} from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyAXxZxhMi7v3Ps-74zKvgh9mIpUY5PnM7g",
  authDomain: "ballkorn-27dc1.firebaseapp.com",
  projectId: "ballkorn-27dc1",
  storageBucket: "ballkorn-27dc1.firebasestorage.app",
  messagingSenderId: "185966637713",
  appId: "1:185966637713:web:697c6f3eee7f434711c530",
  measurementId: "G-Y2PHNX29RW"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
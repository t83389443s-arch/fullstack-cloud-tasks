import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyBjQAlT3SJDaVE0vJr6f0tfw20Y0Ba3EPE",
  authDomain: "tamirat-fullstack-app-43d80" + ".firebaseapp.com",
  projectId: "tamirat-fullstack-app-43d80",
  storageBucket: "tamirat-fullstack-app-43d80.firebasestorage.app",
  messagingSenderId: "921698920302",
  appId: "1:921698920302:web:a256ddc40c391312a2037f"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();

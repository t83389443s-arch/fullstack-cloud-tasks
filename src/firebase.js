import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBjQAlT3SJDaVE0vJr6f0tfw20Y0Ba3EPE",
  authDomain: "https://firebaseapp.com",
  projectId: "tamirat-fullstack-app-43d80",
  storageBucket: "tamirat-fullstack-app-43d80.firebasestorage.app",
  messagingSenderId: "921698920302",
  appId: "1:921698920302:web:a256ddc40c391312a2037f"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);




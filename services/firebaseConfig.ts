// firebaseConfig.ts
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCmFpMh_ByB2_SkGEWdMGjN0MkMgJkmxjc",
  authDomain: "shield-poc.firebaseapp.com",
  projectId: "shield-poc",
  storageBucket: "shield-poc.firebasestorage.app",
  messagingSenderId: "523886058914",
  appId: "1:523886058914:web:7ff2c8a7d345f1d29566fb",
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);

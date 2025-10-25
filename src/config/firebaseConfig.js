// firebaseConfig.js
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getDatabase } from "firebase/database"; // Add this

const firebaseConfig = {
  apiKey: "AIzaSyD9m1HawED3CSK-SuLtlsfxmADNeE0V9jc",
  authDomain: "nightwake-studio.firebaseapp.com",
  databaseURL: "https://nightwake-studio-default-rtdb.firebaseio.com",
  projectId: "nightwake-studio",
  storageBucket: "nightwake-studio.firebasestorage.app",
  messagingSenderId: "842999894667",
  appId: "1:842999894667:web:d5e9dd24cdc45c81d67a8e",
  measurementId: "G-5ZFHJ44X39"
};

const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const database = getDatabase(app); // ✅ Realtime Database

export { database };

import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";
import { getDatabase, ref, set, onValue } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-database.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyDlJc9RKKgLO0gzxU_yQM3sP2kGjKDbN2M",
  authDomain: "buhibaka-v2.firebaseapp.com",
  databaseURL: "https://buhibaka-v2-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "buhibaka-v2",
  storageBucket: "buhibaka-v2.firebasestorage.app",
  messagingSenderId: "110917039521",
  appId: "1:110917039521:web:79983f7c5f3e30779787e0",
  measurementId: "G-ELDMDKW97Q"
};

const app = initializeApp(firebaseConfig);
const db = getDatabase(app);
const auth = getAuth(app);

export { db, auth, ref, set, onValue };
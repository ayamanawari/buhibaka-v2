import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";
import { getDatabase, ref, set, onValue } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-database.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyAjZgA71XLeXV7zlPrs8PRoKx2rVk3w4j0",
  authDomain: "buhibakaapps.firebaseapp.com",
  databaseURL: "https://buhibakaapps-default-rtdb.firebaseio.com",
  projectId: "buhibakaapps",
  storageBucket: "buhibakaapps.firebasestorage.app",
  messagingSenderId: "367273844175",
  appId: "1:367273844175:web:9da9cca801d902029a86ba",
  measurementId: "G-YK0X0V4CNK"
};

const app = initializeApp(firebaseConfig);
const db = getDatabase(app);
const auth = getAuth(app);

export { db, auth, ref, set, onValue };
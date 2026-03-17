// firebase-config.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore.js";

// Your latest OMNIX web app's Firebase configuration 
const firebaseConfig = { 
   apiKey: "AIzaSyCK2lrWwRFhGAdz51rbu8SlAjmLDEnc95E", 
   authDomain: "omnix-baf5a.firebaseapp.com", 
   projectId: "omnix-baf5a", 
   storageBucket: "omnix-baf5a.firebasestorage.app", 
   messagingSenderId: "160191373105", 
   appId: "1:160191373105:web:4b3ce1d20bed3a03645a10" 
};

// Initialize Firebase 
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);

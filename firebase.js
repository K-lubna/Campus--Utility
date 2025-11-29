// Import Firebase modules from CDN
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

// Your Firebase config
const firebaseConfig = {
  apiKey: "AIzaSyD5Hb4OQpPq9iLm1DnsCzz6Wp7Cu-zzK9g",
  authDomain: "campus-utility-fa622.firebaseapp.com",
  projectId: "campus-utility-fa622",
  storageBucket: "campus-utility-fa622.firebasestorage.app",
  messagingSenderId: "124593019192",
  appId: "1:124593019192:web:f2ea3097edaa94f96d09cd"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize services
const auth = getAuth(app);
const db = getFirestore(app);

// Export services
export { auth, db };

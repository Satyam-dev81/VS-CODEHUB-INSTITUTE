import { initializeApp } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-app.js";

import { getAuth, onAuthStateChanged, signOut } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-auth.js";

// Firebase Configuration
const firebaseConfig = {
  apiKey: "AIzaSyD-5EpR49ShzCdwe3oP_Wcpow8cdSoXW3M",
  authDomain: "vs-codehub-institute.firebaseapp.com",
  projectId: "vs-codehub-institute",
  storageBucket: "vs-codehub-institute.firebasestorage.app",
  messagingSenderId: "449519920122",
  appId: "1:449519920122:web:a990ba35e7d3c16447ba43",
  measurementId: "G-05MXQ6Y667",
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

// Login Status Check
onAuthStateChanged(auth, (user) => {
  if (user) {
    // User Login Hai

    document.getElementById("loginBtn").style.display = "none";
    document.getElementById("signupBtn").style.display = "none";
    document.getElementById("logoutBtn").style.display = "block";
  } else {
    // User Login Nahi Hai

    document.getElementById("loginBtn").style.display = "block";
    document.getElementById("signupBtn").style.display = "block";
    document.getElementById("logoutBtn").style.display = "none";
  }
});

// Logout
document.getElementById("logoutBtn").addEventListener("click", () => {
  signOut(auth)
    .then(() => {
      alert("Logout Successfully!");
    })
    .catch((error) => {
      console.log(error.message); 
    });
});

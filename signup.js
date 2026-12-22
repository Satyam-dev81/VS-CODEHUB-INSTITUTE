// Import the functions you need from the SDKs you need
import { initializeApp } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-app.js";
// import { getAnalytics } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-analytics.js";
// import { getAuth } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-auth.js";
import { getAuth, createUserWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-auth.js";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyD-5EpR49ShzCdwe3oP_Wcpow8cdSoXW3M",
  authDomain: "vs-codehub-institute.firebaseapp.com",
  projectId: "vs-codehub-institute",
  storageBucket: "vs-codehub-institute.firebasestorage.app",
  messagingSenderId: "449519920122",
  appId: "1:449519920122:web:a990ba35e7d3c16447ba43",
  measurementId: "G-05MXQ6Y667",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
// const analytics = getAnalytics(app);
const auth = getAuth(app);
console.log("Working code");

function signup() {
  const email = document.getElementById("email").value;
  const password = document.getElementById("emailpass").value;

  createUserWithEmailAndPassword(auth, email, password).then((userCredinal) => {
    console.log(userCredinal.user.uid);
    window.location.href = "Home.html";
  });
}
const signUp = document.getElementById("signup");
signUp.addEventListener("click", signup);

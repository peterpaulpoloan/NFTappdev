// Import Firebase modules
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.0.1/firebase-app.js";
import { getAuth, GoogleAuthProvider, signInWithPopup } from "https://www.gstatic.com/firebasejs/11.0.1/firebase-auth.js";

// Your Firebase config
const firebaseConfig = {
  apiKey: "AIzaSyBtWTxfOuLOVMMinJFjVOPirlB4cmo3cBs",
  authDomain: "nft-project-b6687.firebaseapp.com",
  projectId: "nft-project-b6687",
  storageBucket: "nft-project-b6687.appspot.com",
  messagingSenderId: "1050825897595",
  appId: "1:1050825897595:web:9671d769b66652ddb2d4de"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const provider = new GoogleAuthProvider();

// Login button logic
document.addEventListener("DOMContentLoaded", () => {
  const loginBtn = document.getElementById("login-btn");
  if (loginBtn) {
    loginBtn.addEventListener("click", async (e) => {
      e.preventDefault();
      try {
        const result = await signInWithPopup(auth, provider);
        const user = result.user;
        alert(`Welcome, ${user.displayName}!`);
      } catch (error) {
        console.error("Login error:", error);
        alert("Login failed. Check console for details.");
      }
    });
  }
});

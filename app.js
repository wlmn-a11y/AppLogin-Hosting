// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAGnKahL2ZV4imXoSN2YDa0hsRZZVM2mFY",
  authDomain: "applogin-93a6b.firebaseapp.com",
  projectId: "applogin-93a6b",
  storageBucket: "applogin-93a6b.firebasestorage.app",
  messagingSenderId: "341555095890",
  appId: "1:341555095890:web:c450c3523c840bb75b328b",
  measurementId: "G-BYSTCH821C"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
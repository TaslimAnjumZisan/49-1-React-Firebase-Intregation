//Danger!!!!!!!!!
import { getAuth } from "firebase/auth";

// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDPbeyhoqPhOspn0E9AlQwgbjdvn3oICX4",
  authDomain: "react-firebase-auth-dd3ef.firebaseapp.com",
  projectId: "react-firebase-auth-dd3ef",
  storageBucket: "react-firebase-auth-dd3ef.firebasestorage.app",
  messagingSenderId: "150636258662",
  appId: "1:150636258662:web:0ede95c585b4d0263314a7"
};

// Initialize Firebase
  const app = initializeApp(firebaseConfig);


 // Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);
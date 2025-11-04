// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCc73KE1ODVzTHhhfL2k5Dxdcm346oWSQ4",
  authDomain: "smart-deals-eb13b.firebaseapp.com",
  projectId: "smart-deals-eb13b",
  storageBucket: "smart-deals-eb13b.firebasestorage.app",
  messagingSenderId: "475284144343",
  appId: "1:475284144343:web:94e9915a631609e9cd3092",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
export default auth;

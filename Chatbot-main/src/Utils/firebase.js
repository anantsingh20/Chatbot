import { getAuth } from "firebase/auth";
// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCwZr7W0s_uF3Hs5ZJFu_g0tKNfGmm_fmw",
  authDomain: "netflixgpt-56572.firebaseapp.com",
  projectId: "netflixgpt-56572",
  storageBucket: "netflixgpt-56572.firebasestorage.app",
  messagingSenderId: "666783833968",
  appId: "1:666783833968:web:3dcd5b9af25a42a7cff9b5",
  measurementId: "G-54ENNYRYFE",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

export const auth = getAuth();

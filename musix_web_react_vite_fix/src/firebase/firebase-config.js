import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";

const firebaseConfig = {
  apiKey: "AIzaSyDPbI_NdDfV3zKX5dz8A9aSd_-SFrRBKok",
  authDomain: "musix-de45e.firebaseapp.com",
  projectId: "musix-de45e",
  storageBucket: "musix-de45e.appspot.com",
  messagingSenderId: "729386267193",
  appId: "1:729386267193:web:0dadb46628882a863cd3e8",
  measurementId: "G-51D21RB4QH"
};

const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
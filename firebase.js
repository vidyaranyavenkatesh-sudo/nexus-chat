import { initializeApp } from "firebase/app";
import { getAnalytics, isSupported } from "firebase/analytics";
import { getDatabase } from "firebase/database";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyBW2OW-jaqqu1Wf8Zc26r3IFxO0Xy1o2NA",
  authDomain: "nexus-chat-firebase.firebaseapp.com",
  databaseURL: "https://nexus-chat-firebase-default-rtdb.firebaseio.com",
  projectId: "nexus-chat-firebase",
  storageBucket: "nexus-chat-firebase.firebasestorage.app",
  messagingSenderId: "658666215999",
  appId: "1:658666215999:web:1bda3163cb2ba5a96d768a",
  measurementId: "G-G486RHKQ5G",
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getDatabase(app);

// Safe analytics for localhost
isSupported().then((supported) => {
  if (supported) {
    getAnalytics(app);
  }
});

export default app;
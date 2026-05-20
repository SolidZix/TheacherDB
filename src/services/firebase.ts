import AsyncStorage from "@react-native-async-storage/async-storage";
import { initializeApp } from "firebase/app";
import {
    getAuth,
    getReactNativePersistence,
    initializeAuth,
} from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { Platform } from "react-native";

const firebaseConfig = {
  apiKey: "AIzaSyD6j4q7SnGr2mAdF5m9DH8gFaimsQCGOL4",
  authDomain: "teacher-db3ab.firebaseapp.com",
  projectId: "teacher-db3ab",
  storageBucket: "teacher-db3ab.firebasestorage.app",
  messagingSenderId: "366443966752",
  appId: "1:366443966752:web:7ce8c4dc4d1d6d1a456745",
  measurementId: "G-4MJX50T5VY",
};

const app = initializeApp(firebaseConfig);

export const auth =
  Platform.OS === "web"
    ? getAuth(app)
    : initializeAuth(app, {
        persistence: getReactNativePersistence(AsyncStorage),
      });

export const db = getFirestore(app);

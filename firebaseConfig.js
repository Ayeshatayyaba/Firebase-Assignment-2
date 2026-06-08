import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyACBpQT627npNa3Ly8WXyqlKOUtrtPPz4A",
  authDomain: "fir-app-b4685.firebaseapp.com",
  projectId: "fir-app-b4685",
  storageBucket: "fir-app-b4685.firebasestorage.app",
  messagingSenderId: "812415758176",
  appId: "1:812415758176:web:76520f2d1be5462a5d7805",
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
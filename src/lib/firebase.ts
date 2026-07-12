import { initializeApp } from "firebase/app";
import { 
  getAuth, 
  GoogleAuthProvider, 
  signInWithPopup, 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword,
  signOut, 
  onAuthStateChanged,
  User as FirebaseUser
} from "firebase/auth";
import { 
  initializeFirestore,
  getFirestore, 
  collection, 
  addDoc, 
  setDoc, 
  doc, 
  serverTimestamp,
  getDoc,
  increment,
  query,
  where,
  getDocs
} from "firebase/firestore";

const firebaseConfig = {
  projectId: "zinc-inscriber-zgtt6",
  appId: "1:594761548883:web:6e011396db32538aa8f2a6",
  apiKey: "AIzaSyACAwB1JSOBwpudxpJQtOaPAJRpIRlM0Zw",
  authDomain: "zinc-inscriber-zgtt6.firebaseapp.com",
  storageBucket: "zinc-inscriber-zgtt6.firebasestorage.app",
  messagingSenderId: "594761548883"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firestore with custom databaseId if configured
const db = initializeFirestore(app, {}, "ai-studio-theengineeringla-3790dafb-7499-4cd6-a46f-0ec4469e192f");

const auth = getAuth(app);
const googleProvider = new GoogleAuthProvider();

export { 
  app, 
  db, 
  auth, 
  googleProvider, 
  signInWithPopup, 
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut, 
  onAuthStateChanged,
  collection, 
  addDoc, 
  setDoc, 
  doc, 
  serverTimestamp,
  getDoc,
  increment,
  query,
  where,
  getDocs
};
export type { FirebaseUser };

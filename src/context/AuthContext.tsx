import { createContext, useContext, useEffect, useState, ReactNode } from "react";
import { 
  auth, 
  googleProvider, 
  signInWithPopup, 
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut, 
  onAuthStateChanged,
  db,
  doc,
  setDoc,
  addDoc,
  collection,
  serverTimestamp,
  increment,
  FirebaseUser
} from "../lib/firebase";

interface AuthContextType {
  user: FirebaseUser | null;
  loading: boolean;
  guestMode: boolean;
  setGuestMode: (val: boolean) => void;
  signInWithGoogle: () => Promise<void>;
  signInWithEmail: (email: string, pass: string) => Promise<void>;
  signUpWithEmail: (email: string, pass: string, name: string) => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<FirebaseUser | null>(null);
  const [loading, setLoading] = useState(true);
  const [guestMode, setGuestMode] = useState(false);

  // Track visit telemetry
  const recordVisit = async (currentUser: FirebaseUser | null) => {
    try {
      const visitData = {
        timestamp: serverTimestamp(),
        uid: currentUser ? currentUser.uid : "guest",
        email: currentUser ? currentUser.email : "guest",
        name: currentUser ? (currentUser.displayName || currentUser.email?.split("@")[0] || "Guest") : "Guest",
        userAgent: navigator.userAgent,
        language: navigator.language,
        referrer: document.referrer || "direct",
        screenResolution: `${window.innerWidth}x${window.innerHeight}`,
      };

      await addDoc(collection(db, "visits"), visitData);
      console.log("[Telemetry] Visit recorded:", visitData.name);
    } catch (error) {
      console.error("[Telemetry] Failed to record visit:", error);
    }
  };

  // Sync user profile in Firestore
  const syncUserProfile = async (currentUser: FirebaseUser) => {
    try {
      const userRef = doc(db, "users", currentUser.uid);
      await setDoc(userRef, {
        uid: currentUser.uid,
        name: currentUser.displayName || currentUser.email?.split("@")[0] || "User",
        email: currentUser.email,
        photoURL: currentUser.photoURL || "",
        lastActive: serverTimestamp(),
        visitCount: increment(1)
      }, { merge: true });
      console.log("[Firestore] User profile synced:", currentUser.email);
    } catch (error) {
      console.error("[Firestore] Failed to sync user profile:", error);
    }
  };

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      setUser(currentUser);
      setLoading(false);

      if (currentUser) {
        // Sync profile for authenticated users
        await syncUserProfile(currentUser);
      }
      
      // Record visit telemetry
      await recordVisit(currentUser);
    });

    return () => unsubscribe();
  }, []);

  const signInWithGoogle = async () => {
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (error: any) {
      console.error("Google sign in failed:", error);
      throw error;
    }
  };

  const signInWithEmail = async (email: string, pass: string) => {
    try {
      await signInWithEmailAndPassword(auth, email, pass);
    } catch (error: any) {
      console.error("Email sign in failed:", error);
      throw error;
    }
  };

  const signUpWithEmail = async (email: string, pass: string, name: string) => {
    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, pass);
      const createdUser = userCredential.user;
      
      // Custom sync with given display name
      const userRef = doc(db, "users", createdUser.uid);
      await setDoc(userRef, {
        uid: createdUser.uid,
        name: name,
        email: email,
        photoURL: "",
        lastActive: serverTimestamp(),
        visitCount: 1
      }, { merge: true });

    } catch (error: any) {
      console.error("Email sign up failed:", error);
      throw error;
    }
  };

  const logout = async () => {
    try {
      await signOut(auth);
      setGuestMode(false);
    } catch (error: any) {
      console.error("Sign out failed:", error);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        guestMode,
        setGuestMode,
        signInWithGoogle,
        signInWithEmail,
        signUpWithEmail,
        logout
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}

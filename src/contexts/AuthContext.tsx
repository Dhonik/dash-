"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { 
  User as FirebaseUser, 
  onAuthStateChanged, 
  signInWithEmailAndPassword, 
  signOut as firebaseSignOut 
} from "firebase/auth";
import { auth } from "@/lib/firebase";
import { User, UserRole } from "@/lib/types";

interface AuthContextType {
  user: User | null;
  loading: boolean;
  signIn: (email: string, password: string) => Promise<void>;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  loading: true,
  signIn: async () => {},
  signOut: async () => {},
});

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      if (firebaseUser) {
        // Mock role fetching, in reality fetch from Firestore/Custom Claims
        const role: UserRole = firebaseUser.email?.includes("admin") 
          ? "super_admin" 
          : "staff";
          
        setUser({
          uid: firebaseUser.uid,
          email: firebaseUser.email || "",
          displayName: firebaseUser.displayName || firebaseUser.email?.split("@")[0] || "User",
          role,
          photoURL: firebaseUser.photoURL || undefined
        });
      } else {
        setUser(null);
      }
      setLoading(false);
    });

    return unsubscribe;
  }, []);

  const signIn = async (email: string, password: string) => {
    // If no real API key is present, mock the login for demo purposes
    if (process.env.NEXT_PUBLIC_FIREBASE_API_KEY === "dummy" || !process.env.NEXT_PUBLIC_FIREBASE_API_KEY) {
      return new Promise<void>((resolve) => {
        setTimeout(() => {
          setUser({
            uid: "mock-uid-123",
            email,
            displayName: "Demo Admin",
            role: "super_admin",
          });
          // mock setting a cookie for middleware to see
          document.cookie = "mock_auth=true; path=/";
          resolve();
        }, 1000);
      });
    }

    await signInWithEmailAndPassword(auth, email, password);
  };

  const signOut = async () => {
    if (process.env.NEXT_PUBLIC_FIREBASE_API_KEY === "dummy" || !process.env.NEXT_PUBLIC_FIREBASE_API_KEY) {
      setUser(null);
      document.cookie = "mock_auth=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
      return;
    }
    await firebaseSignOut(auth);
  };

  return (
    <AuthContext.Provider value={{ user, loading, signIn, signOut }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);

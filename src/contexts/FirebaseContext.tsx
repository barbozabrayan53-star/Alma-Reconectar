import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  onAuthStateChanged,
  signInWithPopup,
  signOut,
  User,
} from 'firebase/auth';
import {
  ADMIN_BOOTSTRAP_EMAIL,
  auth,
  googleProvider,
} from '../lib/firebase';
import {
  ensureUserProfile,
  StoredAppointmentRequest,
  StoredJourneyRecord,
  StoredPrivateContact,
  StoredUserProfile,
  subscribeAppointments,
  subscribeUserJourneys,
  subscribeUserProfileAndContact,
} from '../lib/almaFirestore';

interface FirebaseContextValue {
  user: User | null;
  authReady: boolean;
  isAdmin: boolean;
  profile: StoredUserProfile | null;
  privateContact: StoredPrivateContact | null;
  journeys: StoredJourneyRecord[];
  appointments: StoredAppointmentRequest[];
  firestoreError: string | null;
  signInWithGoogle: () => Promise<User | null>;
  signOutUser: () => Promise<void>;
}

const FirebaseContext = createContext<FirebaseContextValue | undefined>(undefined);

export function FirebaseProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [profile, setProfile] = useState<StoredUserProfile | null>(null);
  const [privateContact, setPrivateContact] = useState<StoredPrivateContact | null>(null);
  const [journeys, setJourneys] = useState<StoredJourneyRecord[]>([]);
  const [appointments, setAppointments] = useState<StoredAppointmentRequest[]>([]);
  const [firestoreError, setFirestoreError] = useState<string | null>(null);

  const isAdmin = Boolean(
    user?.emailVerified && user.email === ADMIN_BOOTSTRAP_EMAIL
  );

  useEffect(() => {
    const unsubscribeAuth = onAuthStateChanged(auth, (nextUser) => {
      setUser(nextUser);
      setAuthReady(true);

      if (!nextUser) {
        setProfile(null);
        setPrivateContact(null);
        setJourneys([]);
        setAppointments([]);
        setFirestoreError(null);
      }
    });

    return () => unsubscribeAuth();
  }, []);

  useEffect(() => {
    if (!authReady || !user) return;

    let unsubProfileAndContact: (() => void) | undefined;
    let unsubJourneys: (() => void) | undefined;
    let unsubAppointments: (() => void) | undefined;

    const handleErr = (err: Error) => {
      setFirestoreError(err.message);
    };

    void ensureUserProfile(user)
      .then(() => {
        unsubProfileAndContact = subscribeUserProfileAndContact(
          user.uid,
          setProfile,
          setPrivateContact,
          handleErr
        );
        unsubJourneys = subscribeUserJourneys(user.uid, setJourneys, handleErr);
        unsubAppointments = subscribeAppointments(
          user.uid,
          isAdmin,
          setAppointments,
          handleErr
        );
      })
      .catch((err) => {
        setFirestoreError(err instanceof Error ? err.message : String(err));
      });

    return () => {
      unsubProfileAndContact?.();
      unsubJourneys?.();
      unsubAppointments?.();
    };
  }, [authReady, user, isAdmin]);

  const signInWithGoogle = async (): Promise<User | null> => {
    setFirestoreError(null);
    const result = await signInWithPopup(auth, googleProvider);
    if (result.user) {
      await ensureUserProfile(result.user);
    }
    return result.user;
  };

  const signOutUser = async (): Promise<void> => {
    await signOut(auth);
  };

  return (
    <FirebaseContext.Provider
      value={{
        user,
        authReady,
        isAdmin,
        profile,
        privateContact,
        journeys,
        appointments,
        firestoreError,
        signInWithGoogle,
        signOutUser,
      }}
    >
      {children}
    </FirebaseContext.Provider>
  );
}

export function useFirebase() {
  const ctx = useContext(FirebaseContext);
  if (!ctx) {
    throw new Error('useFirebase deve ser usado dentro de FirebaseProvider');
  }
  return ctx;
}

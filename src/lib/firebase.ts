import type { Auth, User } from 'firebase/auth';
import type { Firestore } from 'firebase/firestore';
import { GUIDE_SLUG } from '../data/guideMeta';
import type { GuideStateV2 } from '../types/guide';

const SLUG_RE = /^[a-z0-9-]+$/;

function readEnv(key: string): string {
  const val = (import.meta.env as Record<string, string | undefined>)[key];
  return typeof val === 'string' ? val.trim() : '';
}

const firebaseConfig = {
  apiKey: readEnv('VITE_FIREBASE_API_KEY'),
  authDomain: readEnv('VITE_FIREBASE_AUTH_DOMAIN'),
  projectId: readEnv('VITE_FIREBASE_PROJECT_ID'),
  storageBucket: readEnv('VITE_FIREBASE_STORAGE_BUCKET'),
  messagingSenderId: readEnv('VITE_FIREBASE_MESSAGING_SENDER_ID'),
  appId: readEnv('VITE_FIREBASE_APP_ID'),
  measurementId: readEnv('VITE_FIREBASE_MEASUREMENT_ID') || undefined,
};

export const ACTIVE_GUIDE_SLUG = (() => {
  const raw = readEnv('VITE_GUIDE_SLUG') || GUIDE_SLUG;
  return SLUG_RE.test(raw) ? raw : GUIDE_SLUG;
})();

export const isFirebaseConfigured = Boolean(
  firebaseConfig.apiKey &&
    firebaseConfig.authDomain &&
    firebaseConfig.projectId &&
    firebaseConfig.appId,
);

type FirebaseAuthModule = typeof import('firebase/auth');
type FirestoreModule = typeof import('firebase/firestore');

interface LoadedFirebase {
  authMod: FirebaseAuthModule;
  fsMod: FirestoreModule;
  auth: Auth;
  db: Firestore;
}

let loadedPromise: Promise<LoadedFirebase | null> | null = null;

async function loadFirebase(): Promise<LoadedFirebase | null> {
  if (!isFirebaseConfigured) return null;
  if (!loadedPromise) {
    loadedPromise = (async () => {
      const [appMod, authMod, fsMod] = await Promise.all([
        import('firebase/app'),
        import('firebase/auth'),
        import('firebase/firestore'),
      ]);
      const app = appMod.getApps()[0] ?? appMod.initializeApp(firebaseConfig);
      return { authMod, fsMod, auth: authMod.getAuth(app), db: fsMod.getFirestore(app) };
    })().catch((err) => {
      loadedPromise = null;
      throw err;
    });
  }
  return loadedPromise;
}

export function subscribeAuth(callback: (user: User | null) => void): () => void {
  if (!isFirebaseConfigured) {
    callback(null);
    return () => {};
  }
  let unsub: (() => void) | null = null;
  let cancelled = false;
  void loadFirebase()
    .then((services) => {
      if (cancelled || !services) return;
      unsub = services.authMod.onAuthStateChanged(services.auth, callback);
    })
    .catch(() => {
      if (!cancelled) callback(null);
    });
  return () => {
    cancelled = true;
    unsub?.();
  };
}

export function mapAuthError(err: unknown): string {
  const code =
    typeof err === 'object' && err !== null && 'code' in err
      ? String((err as { code?: unknown }).code ?? '')
      : '';
  switch (code) {
    case 'auth/popup-blocked':
      return 'Popup was blocked by your browser. Allow popups or sign in with Email & Password.';
    case 'auth/popup-closed-by-user':
    case 'auth/cancelled-popup-request':
      return 'Sign-in popup was closed before completing.';
    case 'auth/invalid-credential':
    case 'auth/wrong-password':
    case 'auth/user-not-found':
      return 'Invalid email or password. Check your credentials or use Password Reset.';
    case 'auth/email-already-in-use':
      return 'An account with that email already exists. Try signing in instead.';
    case 'auth/weak-password':
      return 'Password must be at least 6 characters long.';
    case 'auth/invalid-email':
      return 'Please enter a valid email address.';
    case 'auth/too-many-requests':
      return 'Too many attempts. Wait a minute and try again.';
    case 'auth/network-request-failed':
      return 'Network unavailable. Your progress stays safely saved on this device.';
    default:
      return 'Authentication request could not be completed. Your local progress is safe.';
  }
}

export async function signInWithGoogle(): Promise<User> {
  const s = await loadFirebase();
  if (!s) throw new Error('Cloud sync is not enabled.');
  const provider = new s.authMod.GoogleAuthProvider();
  provider.setCustomParameters({ prompt: 'select_account' });
  return (await s.authMod.signInWithPopup(s.auth, provider)).user;
}

export async function signInWithEmail(email: string, password: string): Promise<User> {
  const s = await loadFirebase();
  if (!s) throw new Error('Cloud sync is not enabled.');
  return (await s.authMod.signInWithEmailAndPassword(s.auth, email.trim(), password)).user;
}

export async function registerWithEmail(email: string, password: string): Promise<User> {
  const s = await loadFirebase();
  if (!s) throw new Error('Cloud sync is not enabled.');
  return (await s.authMod.createUserWithEmailAndPassword(s.auth, email.trim(), password)).user;
}

export async function sendResetEmail(email: string): Promise<void> {
  const s = await loadFirebase();
  if (!s) throw new Error('Cloud sync is not enabled.');
  await s.authMod.sendPasswordResetEmail(s.auth, email.trim());
}

export async function signOutUser(): Promise<void> {
  const s = await loadFirebase();
  if (!s) return;
  await s.authMod.signOut(s.auth);
}

export async function fetchCloudState(uid: string): Promise<unknown | null> {
  const s = await loadFirebase();
  if (!s) return null;
  const snap = await s.fsMod.getDoc(s.fsMod.doc(s.db, 'users', uid, 'guides', ACTIVE_GUIDE_SLUG));
  return snap.exists() ? snap.data() : null;
}

export async function saveCloudState(uid: string, state: GuideStateV2): Promise<void> {
  const s = await loadFirebase();
  if (!s) return;
  await s.fsMod.setDoc(
    s.fsMod.doc(s.db, 'users', uid, 'guides', ACTIVE_GUIDE_SLUG),
    {
      schemaVersion: 2,
      guideSlug: ACTIVE_GUIDE_SLUG,
      checked: state.checked,
      preferences: state.preferences,
      notes: state.notes,
      lastVisitedStopId: state.lastVisitedStopId ?? '',
      clientUpdatedAt: state.updatedAt,
      updatedAt: s.fsMod.serverTimestamp(),
    },
    { merge: false },
  );
}

import { useEffect, useRef, useState, type FormEvent } from 'react';
import type { User } from 'firebase/auth';
import { SYNC_STATUS_LABELS } from '../../data/guideMeta';
import {
  isFirebaseConfigured,
  mapAuthError,
  registerWithEmail,
  sendResetEmail,
  signInWithEmail,
  signInWithGoogle,
  signOutUser,
} from '../../lib/firebase';
import type { SyncStatus } from '../../types/guide';

interface AuthSyncModalProps {
  open: boolean;
  onClose: () => void;
  user: User | null;
  syncStatus: SyncStatus;
  syncError: string | null;
}

type AuthMode = 'signin' | 'signup' | 'reset';

export function AuthSyncModal({
  open,
  onClose,
  user,
  syncStatus,
  syncError,
}: AuthSyncModalProps) {
  const [mode, setMode] = useState<AuthMode>('signin');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;
  const openSeqRef = useRef(0);

  useEffect(() => {
    setPassword('');
    setEmail('');
  }, [user]);

  useEffect(() => {
    openSeqRef.current += 1;
    if (!open) {
      setPassword('');
      setEmail('');
      setErrorMsg(null);
      setFeedback(null);
      setBusy(false);
      return;
    }
    setErrorMsg(null);
    setFeedback(null);
    previousFocusRef.current =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const focusTimer = window.setTimeout(() => closeBtnRef.current?.focus(), 20);
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !e.defaultPrevented) onCloseRef.current();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', onKeyDown);
      window.setTimeout(() => previousFocusRef.current?.focus(), 0);
    };
  }, [open]);

  if (!open) return null;

  const handleGoogle = async () => {
    const seq = openSeqRef.current;
    setPassword('');
    setBusy(true);
    setErrorMsg(null);
    setFeedback(null);
    try {
      await signInWithGoogle();
      if (openSeqRef.current === seq) onClose();
    } catch (err) {
      if (openSeqRef.current === seq) setErrorMsg(mapAuthError(err));
    } finally {
      if (openSeqRef.current === seq) setBusy(false);
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim()) {
      setErrorMsg('Please enter your email address.');
      return;
    }
    const seq = openSeqRef.current;
    setBusy(true);
    setErrorMsg(null);
    setFeedback(null);
    try {
      if (mode === 'reset') {
        await sendResetEmail(email);
        if (openSeqRef.current === seq) {
          setFeedback('Password reset link sent. Check your inbox.');
        }
      } else if (mode === 'signup') {
        await registerWithEmail(email, password);
        if (openSeqRef.current === seq) onClose();
      } else {
        await signInWithEmail(email, password);
        if (openSeqRef.current === seq) onClose();
      }
    } catch (err) {
      if (openSeqRef.current === seq) setErrorMsg(mapAuthError(err));
    } finally {
      setPassword('');
      if (openSeqRef.current === seq) setBusy(false);
    }
  };

  const handleSignOut = async () => {
    const seq = openSeqRef.current;
    setBusy(true);
    setErrorMsg(null);
    setPassword('');
    setEmail('');
    try {
      await signOutUser();
      if (openSeqRef.current === seq) onClose();
    } catch (err) {
      if (openSeqRef.current === seq) setErrorMsg(mapAuthError(err));
    } finally {
      if (openSeqRef.current === seq) setBusy(false);
    }
  };

  return (
    <div
      className="modal-backdrop fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="auth-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="doc-card w-full max-w-md rounded-2xl p-6 shadow-2xl">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-[var(--accent-crimson)]">
              Cloud Account
            </p>
            <h2 id="auth-modal-title" className="font-display text-xl font-bold text-[var(--ink-primary)]">
              {user ? 'Your Cloud Account' : 'Sign In to Sync Across Devices'}
            </h2>
          </div>
          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            className="btn-ghost rounded-lg px-2.5 py-1 text-sm"
            aria-label="Close account modal"
          >
            ✕
          </button>
        </div>

        {!isFirebaseConfigured ? (
          <div className="mt-4 space-y-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-elevated)] p-4 text-sm text-[var(--ink-secondary)]">
            <p className="font-semibold text-[var(--ink-primary)]">Saved on This Device</p>
            <p>
              Cloud account sync is not turned on here. Your checklist progress, game version
              choice, and notes save automatically on this device, and you can save or load a backup
              file anytime in the <strong>Cerberus Log</strong> tab.
            </p>
          </div>
        ) : user ? (
          <div className="mt-4 space-y-4">
            <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-elevated)] p-4 text-sm">
              <p className="text-xs uppercase tracking-wider text-[var(--ink-muted)]">Signed in as</p>
              <p className="mt-0.5 font-mono text-sm font-semibold text-[var(--ink-primary)]">
                {user.email ?? user.displayName ?? 'Synced Player'}
              </p>
              <p className="mt-2 text-xs text-[var(--ink-secondary)]">
                Cloud sync status:{' '}
                <strong className="font-semibold text-[var(--ink-primary)]">
                  {SYNC_STATUS_LABELS[syncStatus]}
                </strong>
              </p>
              {syncError && (
                <p className="mt-2 text-xs text-[var(--accent-danger)]">
                  Your progress is still on this device. Try signing in again or saving a backup file.
                </p>
              )}
            </div>
            <button
              type="button"
              onClick={handleSignOut}
              disabled={busy}
              className="btn-secondary w-full rounded-xl px-4 py-2.5 text-sm font-semibold"
            >
              {busy ? 'Signing out…' : 'Sign Out'}
            </button>
          </div>
        ) : (
          <div className="mt-4 space-y-4">
            <button
              type="button"
              onClick={handleGoogle}
              disabled={busy}
              className="btn-primary w-full rounded-xl px-4 py-2.5 text-sm font-semibold"
            >
              Continue with Google
            </button>

            <div className="flex items-center gap-3 text-xs text-[var(--ink-muted)]">
              <div className="h-px flex-1 bg-[var(--border-subtle)]" />
              <span>OR EMAIL</span>
              <div className="h-px flex-1 bg-[var(--border-subtle)]" />
            </div>

            <div className="flex gap-1 rounded-xl bg-[var(--surface-elevated)] p-1 text-xs">
              {(['signin', 'signup', 'reset'] as AuthMode[]).map((m) => (
                <button
                  key={m}
                  type="button"
                  aria-pressed={mode === m}
                  onClick={() => {
                    setMode(m);
                    setPassword('');
                    setErrorMsg(null);
                    setFeedback(null);
                  }}
                  className={`flex-1 rounded-lg px-2 py-1.5 font-semibold transition ${
                    mode === m ? 'tab-pill-active' : 'text-[var(--ink-secondary)]'
                  }`}
                >
                  {m === 'signin' ? 'Sign In' : m === 'signup' ? 'Create Account' : 'Reset Password'}
                </button>
              ))}
            </div>

            <form onSubmit={handleSubmit} className="space-y-3">
              <div>
                <label
                  htmlFor="ff7doc-auth-email"
                  className="mb-1 block text-xs font-semibold text-[var(--ink-secondary)]"
                >
                  Email
                </label>
                <input
                  id="ff7doc-auth-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="doc-input w-full rounded-xl px-3 py-2 text-sm"
                  placeholder="player@example.com"
                />
              </div>

              {mode !== 'reset' && (
                <div>
                  <label
                    htmlFor="ff7doc-auth-password"
                    className="mb-1 block text-xs font-semibold text-[var(--ink-secondary)]"
                  >
                    Password
                  </label>
                  <input
                    id="ff7doc-auth-password"
                    name="password"
                    type="password"
                    autoComplete={mode === 'signup' ? 'new-password' : 'current-password'}
                    required
                    minLength={6}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="doc-input w-full rounded-xl px-3 py-2 text-sm"
                    placeholder="At least 6 characters"
                  />
                </div>
              )}

              {errorMsg && (
                <p role="alert" className="doc-callout-danger rounded-lg px-3 py-2 text-xs text-[var(--accent-danger)]">
                  {errorMsg}
                </p>
              )}
              {feedback && (
                <p role="status" className="doc-callout-proto rounded-lg px-3 py-2 text-xs text-[var(--accent-proto)]">
                  {feedback}
                </p>
              )}

              <button
                type="submit"
                disabled={busy}
                className="btn-secondary w-full rounded-xl px-4 py-2.5 text-sm font-semibold"
              >
                {busy
                  ? 'Working…'
                  : mode === 'signin'
                    ? 'Sign In with Email'
                    : mode === 'signup'
                      ? 'Create Account'
                      : 'Send Password Reset Email'}
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { User } from 'firebase/auth';
import {
  fetchCloudState,
  isFirebaseConfigured,
  saveCloudState,
  subscribeAuth,
} from '../lib/firebase';
import {
  createDefaultState,
  loadCompanionState,
  loadLocalState,
  sanitizeCompanionText,
  sanitizeGuideState,
  saveCompanionState,
  saveLocalState,
} from '../lib/storage';
import {
  buildSyncConflict,
  hasMeaningfulProgress,
  mergeStates,
  statesDiffer,
} from '../lib/syncEngine';
import { ALL_TRACKABLE_IDS } from '../data/trackables';
import { THEME_STORAGE_KEY } from '../data/guideMeta';
import type {
  ChapterId,
  CompanionState,
  EditionMode,
  GuideMode,
  GuideStateV2,
  NavTabId,
  SyncConflict,
  SyncStatus,
  ThemeMode,
} from '../types/guide';

const ALLOWED_IDS = new Set(ALL_TRACKABLE_IDS);

export function useGuideProgress() {
  const [user, setUser] = useState<User | null>(null);
  const [state, setState] = useState<GuideStateV2>(() => loadLocalState(null, ALLOWED_IDS));
  const [companion, setCompanion] = useState<CompanionState>(() => loadCompanionState());
  const [syncStatus, setSyncStatus] = useState<SyncStatus>(
    isFirebaseConfigured ? 'idle' : 'local-only',
  );
  const [syncError, setSyncError] = useState<string | null>(null);
  const [conflict, setConflict] = useState<SyncConflict | null>(null);

  const stateRef = useRef(state);
  stateRef.current = state;
  const userRef = useRef<User | null>(user);
  userRef.current = user;
  const syncBlockedRef = useRef(false);
  const syncTimerRef = useRef<number | null>(null);
  const authSeqRef = useRef(0);

  useEffect(() => {
    const root = document.documentElement;
    const theme = state.preferences.theme;
    if (theme === 'light') {
      root.classList.remove('dark');
      root.dataset.theme = 'light';
    } else {
      root.classList.add('dark');
      root.dataset.theme = 'dark';
    }
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Ignore storage restrictions
    }
  }, [state.preferences.theme]);

  useEffect(() => {
    saveCompanionState(companion);
  }, [companion]);

  const scheduleCloudPush = useCallback((nextState: GuideStateV2, activeUser: User | null) => {
    if (!isFirebaseConfigured || !activeUser || syncBlockedRef.current) return;
    if (syncTimerRef.current !== null) window.clearTimeout(syncTimerRef.current);
    const pushSeq = authSeqRef.current;
    setSyncStatus('syncing');
    syncTimerRef.current = window.setTimeout(async () => {
      syncTimerRef.current = null;
      if (
        syncBlockedRef.current ||
        authSeqRef.current !== pushSeq ||
        userRef.current?.uid !== activeUser.uid
      ) {
        return;
      }
      try {
        await saveCloudState(activeUser.uid, nextState);
        if (authSeqRef.current !== pushSeq) return;
        setSyncStatus('synced');
        setSyncError(null);
      } catch {
        if (authSeqRef.current !== pushSeq) return;
        setSyncStatus('error');
        setSyncError('Cloud sync paused — progress remains saved locally.');
      }
    }, 650);
  }, []);

  const commitState = useCallback(
    (updater: (prev: GuideStateV2) => GuideStateV2) => {
      const next: GuideStateV2 = {
        ...updater(stateRef.current),
        schemaVersion: 2,
        updatedAt: Date.now(),
      };
      stateRef.current = next;
      setState(next);
      saveLocalState(next, userRef.current?.uid ?? null);
      scheduleCloudPush(next, userRef.current);
    },
    [scheduleCloudPush],
  );

  useEffect(() => {
    if (!isFirebaseConfigured) {
      setSyncStatus('local-only');
      return;
    }

    let cancelled = false;
    const unsubscribe = subscribeAuth(async (nextUser) => {
      if (cancelled) return;
      const mySeq = ++authSeqRef.current;
      if (syncTimerRef.current !== null) {
        window.clearTimeout(syncTimerRef.current);
        syncTimerRef.current = null;
      }
      setUser(nextUser);
      userRef.current = nextUser;
      setConflict(null);
      setSyncError(null);

      if (!nextUser) {
        syncBlockedRef.current = false;
        setSyncStatus('idle');
        const guestState = loadLocalState(null, ALLOWED_IDS);
        stateRef.current = guestState;
        setState(guestState);
        return;
      }

      syncBlockedRef.current = true;
      const guestLocal = loadLocalState(null, ALLOWED_IDS);
      const userLocal = loadLocalState(nextUser.uid, ALLOWED_IDS);
      const baseLocal =
        hasMeaningfulProgress(userLocal) || userLocal.updatedAt > 0 ? userLocal : guestLocal;

      setSyncStatus('syncing');
      try {
        const rawCloud = await fetchCloudState(nextUser.uid);
        if (cancelled || authSeqRef.current !== mySeq) return;

        const cloudState = rawCloud ? sanitizeGuideState(rawCloud, ALLOWED_IDS) : null;
        if (!cloudState) {
          syncBlockedRef.current = false;
          saveLocalState(baseLocal, nextUser.uid);
          stateRef.current = baseLocal;
          setState(baseLocal);
          if (hasMeaningfulProgress(baseLocal)) {
            await saveCloudState(nextUser.uid, baseLocal);
          }
          if (!cancelled && authSeqRef.current === mySeq) setSyncStatus('synced');
          return;
        }

        if (!hasMeaningfulProgress(baseLocal)) {
          syncBlockedRef.current = false;
          saveLocalState(cloudState, nextUser.uid);
          stateRef.current = cloudState;
          setState(cloudState);
          setSyncStatus('synced');
          return;
        }

        if (statesDiffer(baseLocal, cloudState)) {
          syncBlockedRef.current = true;
          if (syncTimerRef.current !== null) {
            window.clearTimeout(syncTimerRef.current);
            syncTimerRef.current = null;
          }
          stateRef.current = baseLocal;
          setState(baseLocal);
          setConflict(buildSyncConflict(baseLocal, cloudState));
          setSyncStatus('conflict');
          return;
        }

        syncBlockedRef.current = false;
        saveLocalState(cloudState, nextUser.uid);
        stateRef.current = cloudState;
        setState(cloudState);
        setSyncStatus('synced');
      } catch {
        if (!cancelled && authSeqRef.current === mySeq) {
          syncBlockedRef.current = false;
          stateRef.current = baseLocal;
          setState(baseLocal);
          setSyncStatus('error');
          setSyncError('Could not reach cloud save — running in local mode.');
        }
      }
    });

    return () => {
      cancelled = true;
      unsubscribe();
      if (syncTimerRef.current !== null) window.clearTimeout(syncTimerRef.current);
    };
  }, []);

  const resolveConflict = useCallback(
    async (choice: 'local' | 'cloud' | 'merge') => {
      if (!conflict) return;
      const activeUser = userRef.current;
      const resolved =
        choice === 'local'
          ? { ...conflict.localState, updatedAt: Date.now() }
          : choice === 'cloud'
            ? { ...conflict.cloudState }
            : mergeStates(conflict.localState, conflict.cloudState);

      syncBlockedRef.current = false;
      setConflict(null);
      saveLocalState(resolved, activeUser?.uid ?? null);
      stateRef.current = resolved;
      setState(resolved);

      if (activeUser) {
        const resolveSeq = authSeqRef.current;
        setSyncStatus('syncing');
        try {
          await saveCloudState(activeUser.uid, resolved);
          if (authSeqRef.current !== resolveSeq || userRef.current?.uid !== activeUser.uid) return;
          setSyncStatus('synced');
          setSyncError(null);
        } catch {
          if (authSeqRef.current !== resolveSeq || userRef.current?.uid !== activeUser.uid) return;
          setSyncStatus('error');
          setSyncError('Resolved locally; cloud push will retry on next edit.');
        }
      }
    },
    [conflict],
  );

  const toggleItem = useCallback(
    (id: string) => {
      if (!ALLOWED_IDS.has(id)) return;
      commitState((prev) => {
        const nextChecked = { ...prev.checked };
        if (nextChecked[id]) delete nextChecked[id];
        else nextChecked[id] = true;
        return { ...prev, checked: nextChecked };
      });
    },
    [commitState],
  );

  const setTheme = useCallback(
    (theme: ThemeMode) => commitState((prev) => ({ ...prev, preferences: { ...prev.preferences, theme } })),
    [commitState],
  );
  const toggleTheme = useCallback(
    () => setTheme(stateRef.current.preferences.theme === 'dark' ? 'light' : 'dark'),
    [setTheme],
  );
  const setSpoilerSafe = useCallback(
    (spoilerSafe: boolean) =>
      commitState((prev) => ({ ...prev, preferences: { ...prev.preferences, spoilerSafe } })),
    [commitState],
  );
  const setEditionMode = useCallback(
    (editionMode: EditionMode) =>
      commitState((prev) => ({ ...prev, preferences: { ...prev.preferences, editionMode } })),
    [commitState],
  );
  const setGuideMode = useCallback(
    (guideMode: GuideMode) =>
      commitState((prev) => ({ ...prev, preferences: { ...prev.preferences, guideMode } })),
    [commitState],
  );
  const setNotes = useCallback(
    (rawNotes: string) => commitState((prev) => ({ ...prev, notes: sanitizeCompanionText(rawNotes) })),
    [commitState],
  );
  const setLastVisitedStop = useCallback(
    (stopId: string) => {
      if (stateRef.current.lastVisitedStopId === stopId) return;
      commitState((prev) => ({ ...prev, lastVisitedStopId: stopId }));
    },
    [commitState],
  );
  const replaceState = useCallback((next: GuideStateV2) => commitState(() => next), [commitState]);
  const resetProgress = useCallback(
    () => commitState((prev) => ({ ...createDefaultState(), preferences: { ...prev.preferences } })),
    [commitState],
  );
  const setActiveTab = useCallback((activeTab: NavTabId) => setCompanion((p) => ({ ...p, activeTab })), []);
  const setActiveChapterFilter = useCallback(
    (activeChapterFilter: ChapterId | 'all') => setCompanion((p) => ({ ...p, activeChapterFilter })),
    [],
  );
  const setShowOnlySecrets = useCallback(
    (showOnlyGReportsAndSecrets: boolean) =>
      setCompanion((p) => ({ ...p, showOnlyGReportsAndSecrets })),
    [],
  );

  return useMemo(
    () => ({
      user,
      state,
      companion,
      syncStatus,
      syncError,
      conflict,
      allowedIds: ALLOWED_IDS,
      toggleItem,
      setTheme,
      toggleTheme,
      setSpoilerSafe,
      setEditionMode,
      setGuideMode,
      setNotes,
      setLastVisitedStop,
      replaceState,
      resetProgress,
      resolveConflict,
      setActiveTab,
      setActiveChapterFilter,
      setShowOnlySecrets,
    }),
    [
      user,
      state,
      companion,
      syncStatus,
      syncError,
      conflict,
      toggleItem,
      setTheme,
      toggleTheme,
      setSpoilerSafe,
      setEditionMode,
      setGuideMode,
      setNotes,
      setLastVisitedStop,
      replaceState,
      resetProgress,
      resolveConflict,
      setActiveTab,
      setActiveChapterFilter,
      setShowOnlySecrets,
    ],
  );
}

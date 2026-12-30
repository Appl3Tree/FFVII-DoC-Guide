import type { GuideStateV2, SyncConflict } from '../types/guide';
import { MAX_CLIENT_UPDATED_AT, sanitizeCompanionText } from './storage';

function sortedCheckedKeys(state: GuideStateV2): string[] {
  return Object.keys(state.checked)
    .filter((k) => state.checked[k] === true)
    .sort();
}

export function hasMeaningfulProgress(state: GuideStateV2): boolean {
  return (
    sortedCheckedKeys(state).length > 0 ||
    state.notes.trim().length > 0 ||
    Boolean(state.lastVisitedStopId)
  );
}

export function statesDiffer(a: GuideStateV2, b: GuideStateV2): boolean {
  const keysA = sortedCheckedKeys(a);
  const keysB = sortedCheckedKeys(b);
  if (keysA.length !== keysB.length) return true;
  for (let i = 0; i < keysA.length; i += 1) {
    if (keysA[i] !== keysB[i]) return true;
  }
  if (a.notes.trim() !== b.notes.trim()) return true;
  if (a.preferences.editionMode !== b.preferences.editionMode) return true;
  if (a.preferences.guideMode !== b.preferences.guideMode) return true;
  if (a.preferences.spoilerSafe !== b.preferences.spoilerSafe) return true;
  return false;
}

export function buildSyncConflict(localState: GuideStateV2, cloudState: GuideStateV2): SyncConflict {
  const localKeys = sortedCheckedKeys(localState);
  const cloudKeys = sortedCheckedKeys(cloudState);
  const localSet = new Set(localKeys);
  const cloudSet = new Set(cloudKeys);
  return {
    localState,
    cloudState,
    onlyLocalIds: localKeys.filter((k) => !cloudSet.has(k)),
    onlyCloudIds: cloudKeys.filter((k) => !localSet.has(k)),
  };
}

export function mergeStates(localState: GuideStateV2, cloudState: GuideStateV2): GuideStateV2 {
  const mergedChecked: Record<string, boolean> = {};
  for (const key of sortedCheckedKeys(cloudState)) mergedChecked[key] = true;
  for (const key of sortedCheckedKeys(localState)) mergedChecked[key] = true;

  const localNotes = localState.notes.trim();
  const cloudNotes = cloudState.notes.trim();
  let mergedNotes = localNotes;
  if (!localNotes) mergedNotes = sanitizeCompanionText(cloudNotes);
  else if (cloudNotes && cloudNotes !== localNotes) {
    mergedNotes = sanitizeCompanionText(`${localNotes}\n\n--- Cloud Notes ---\n${cloudNotes}`);
  } else {
    mergedNotes = sanitizeCompanionText(mergedNotes);
  }

  const nextTs = Math.min(
    Math.max(Date.now(), localState.updatedAt, cloudState.updatedAt),
    MAX_CLIENT_UPDATED_AT,
  );

  return {
    schemaVersion: 2,
    checked: mergedChecked,
    preferences: { ...localState.preferences },
    notes: mergedNotes,
    lastVisitedStopId: localState.lastVisitedStopId ?? cloudState.lastVisitedStopId,
    updatedAt: Number.isSafeInteger(nextTs) ? nextTs : Date.now(),
  };
}

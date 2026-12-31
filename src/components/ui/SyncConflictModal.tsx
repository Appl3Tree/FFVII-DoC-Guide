import { useEffect, useRef } from 'react';
import { EDITION_META, GUIDE_MODE_LABELS } from '../../data/guideMeta';
import { TRACKABLE_MAP } from '../../data/trackables';
import { resolveSpoilerString } from '../../lib/spoilerText';
import type { SyncConflict } from '../../types/guide';

interface SyncConflictModalProps {
  conflict: SyncConflict | null;
  spoilerSafe: boolean;
  onResolve: (choice: 'local' | 'cloud' | 'merge') => void;
}

export function SyncConflictModal({
  conflict,
  spoilerSafe,
  onResolve,
}: SyncConflictModalProps) {
  const mergeBtnRef = useRef<HTMLButtonElement | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!conflict) return;
    previousFocusRef.current =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const timer = window.setTimeout(() => mergeBtnRef.current?.focus(), 20);
    return () => {
      window.clearTimeout(timer);
      window.setTimeout(() => previousFocusRef.current?.focus(), 0);
    };
  }, [conflict]);

  if (!conflict) return null;

  const localCount = Object.values(conflict.localState.checked).filter(Boolean).length;
  const cloudCount = Object.values(conflict.cloudState.checked).filter(Boolean).length;
  const notesDiffer = conflict.localState.notes.trim() !== conflict.cloudState.notes.trim();
  const editionDiffers =
    conflict.localState.preferences.editionMode !== conflict.cloudState.preferences.editionMode;
  const guideModeDiffers =
    conflict.localState.preferences.guideMode !== conflict.cloudState.preferences.guideMode;
  const spoilerDiffers =
    conflict.localState.preferences.spoilerSafe !== conflict.cloudState.preferences.spoilerSafe;
  const formatTime = (ts: number) => (ts > 0 ? new Date(ts).toLocaleString() : 'No save date');

  return (
    <div
      className="modal-backdrop fixed inset-0 z-50 flex items-center justify-center p-4"
      role="alertdialog"
      aria-modal="true"
      aria-labelledby="conflict-modal-title"
    >
      <div className="doc-card w-full max-w-2xl rounded-2xl p-6 shadow-2xl">
        <p className="text-xs font-semibold uppercase tracking-widest text-[var(--accent-brass)]">
          Two Different Saves
        </p>
        <h2 id="conflict-modal-title" className="font-display text-xl font-bold text-[var(--ink-primary)]">
          Choose Which Progress to Keep
        </h2>
        <p className="mt-1 text-sm text-[var(--ink-secondary)]">
          This device and your cloud save differ in checked items, notes, or preferences.
        </p>

        <div className="mt-4 grid gap-4 md:grid-cols-2">
          {[
            { label: 'This Device', state: conflict.localState, count: localCount, unique: conflict.onlyLocalIds, col: 'text-[var(--accent-crimson)]' },
            { label: 'Cloud Save', state: conflict.cloudState, count: cloudCount, unique: conflict.onlyCloudIds, col: 'text-[var(--accent-proto)]' },
          ].map((side) => (
            <div key={side.label} className="rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-elevated)] p-4">
              <p className={`text-xs font-semibold uppercase tracking-wider ${side.col}`}>
                {side.label} ({side.count} checked)
              </p>
              <p className="mt-0.5 font-mono text-[10px] text-[var(--ink-muted)]">
                Updated: {formatTime(side.state.updatedAt)}
              </p>
              {editionDiffers && (
                <p className="mt-1 text-[11px] text-[var(--ink-secondary)]">
                  Edition: <strong>{EDITION_META[side.state.preferences.editionMode].shortLabel}</strong>
                </p>
              )}
              {guideModeDiffers && (
                <p className="mt-1 text-[11px] text-[var(--ink-secondary)]">
                  Playstyle: <strong>{GUIDE_MODE_LABELS[side.state.preferences.guideMode]}</strong>
                </p>
              )}
              {spoilerDiffers && (
                <p className="mt-1 text-[11px] text-[var(--ink-secondary)]">
                  Spoiler-Safe: <strong>{side.state.preferences.spoilerSafe ? 'ON' : 'OFF'}</strong>
                </p>
              )}
              {notesDiffer && (
                <p className="mt-1 text-[11px] text-[var(--ink-secondary)]">
                  Notes: {side.state.notes.trim().length} chars
                </p>
              )}
              <p className="mt-2 text-xs text-[var(--ink-muted)]">Only in this save ({side.unique.length}):</p>
              <ul className="mt-1.5 max-h-36 space-y-1 overflow-y-auto text-xs text-[var(--ink-secondary)]">
                {side.unique.length === 0 ? (
                  <li className="italic text-[var(--ink-muted)]">No extra checked items</li>
                ) : (
                  side.unique.slice(0, 12).map((id) => (
                    <li key={id} className="truncate">
                      • {resolveSpoilerString(TRACKABLE_MAP[id]?.label ?? id, spoilerSafe)}
                    </li>
                  ))
                )}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-5 flex flex-wrap justify-end gap-2">
          <button type="button" onClick={() => onResolve('local')} className="btn-secondary rounded-xl px-4 py-2 text-sm font-semibold">
            Keep This Device’s Save
          </button>
          <button type="button" onClick={() => onResolve('cloud')} className="btn-secondary rounded-xl px-4 py-2 text-sm font-semibold">
            Keep Cloud Save
          </button>
          <button ref={mergeBtnRef} type="button" onClick={() => onResolve('merge')} className="btn-primary rounded-xl px-4 py-2 text-sm font-semibold">
            Combine Both Saves
          </button>
        </div>
      </div>
    </div>
  );
}

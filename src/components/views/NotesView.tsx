import { useEffect, useRef, useState, type ChangeEvent } from 'react';
import { SYNC_STATUS_LABELS } from '../../data/guideMeta';
import {
  MAX_IMPORT_BYTES,
  MAX_NOTES_LENGTH,
  parseBackupJson,
  sanitizeCompanionText,
  serializeBackupJson,
} from '../../lib/storage';
import type { GuideStateV2, SyncStatus } from '../../types/guide';

interface NotesViewProps {
  state: GuideStateV2;
  allowedIds: Set<string>;
  syncStatus: SyncStatus;
  onSetNotes: (text: string) => void;
  onImportState: (next: GuideStateV2) => void;
  onResetProgress: () => void;
  onOpenAuth: () => void;
}

const BACKUP_TOO_LARGE = 'That backup file is too large. Choose a backup file saved by this guide.';

function backupErrorMessage(reason: string): string {
  if (reason.startsWith('This backup belongs to ')) {
    return 'That backup file belongs to a different Final Fantasy guide.';
  }
  if (reason.startsWith('Backup file exceeds ')) return BACKUP_TOO_LARGE;
  if (reason === 'Backup file is empty.') return 'That backup file is empty.';
  if (reason.startsWith('Unsupported backup ')) {
    return 'This guide can’t read that version of the backup file.';
  }
  return 'That file is not a valid Dirge of Cerberus backup file.';
}

export function NotesView({
  state,
  allowedIds,
  syncStatus,
  onSetNotes,
  onImportState,
  onResetProgress,
  onOpenAuth,
}: NotesViewProps) {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [statusMsg, setStatusMsg] = useState<{ kind: 'ok' | 'err'; text: string } | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);
  const [draftNotes, setDraftNotes] = useState(state.notes);
  const draftRef = useRef(draftNotes);
  draftRef.current = draftNotes;
  const savedRef = useRef(state.notes);
  savedRef.current = state.notes;
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    draftRef.current = state.notes;
    setDraftNotes(state.notes);
  }, [state.notes]);
  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
      if (draftRef.current !== savedRef.current) onSetNotes(draftRef.current);
    };
  }, [onSetNotes]);

  const handleChange = (val: string) => {
    setDraftNotes(val);
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => {
      timerRef.current = null;
      onSetNotes(val);
    }, 250);
  };

  const handleBlur = () => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    if (draftRef.current !== savedRef.current) onSetNotes(draftRef.current);
  };

  const handleExport = () => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    const freshNotes = sanitizeCompanionText(draftRef.current);
    if (freshNotes !== state.notes) onSetNotes(freshNotes);
    const serialized = serializeBackupJson({ ...state, notes: freshNotes });
    const blob = new Blob([serialized], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `ff7-doc-guide-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setStatusMsg({ kind: 'ok', text: 'Backup file download started.' });
  };

  const handleImport = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    if (file.size > MAX_IMPORT_BYTES) {
      setStatusMsg({ kind: 'err', text: BACKUP_TOO_LARGE });
      return;
    }
    try {
      const res = parseBackupJson(await file.text(), allowedIds);
      if (!res.ok) {
        setStatusMsg({ kind: 'err', text: backupErrorMessage(res.error) });
        return;
      }
      onImportState(res.state);
      setStatusMsg({
        kind: 'ok',
        text: `Loaded ${Object.keys(res.state.checked).length} checked items and your notes.`,
      });
    } catch {
      setStatusMsg({ kind: 'err', text: 'Could not read the selected file.' });
    }
  };

  return (
    <div className="grid gap-5 lg:grid-cols-3">
      <section className="doc-card rounded-2xl p-5 lg:col-span-2">
        <div className="flex items-center justify-between gap-2">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-widest text-[var(--accent-crimson)]">
              Your Notes
            </p>
            <h1 className="font-display text-xl font-bold text-[var(--ink-primary)]">
              Cerberus Log &amp; Loadout Notes
            </h1>
          </div>
          <span className="font-mono text-xs text-[var(--ink-muted)]">
            {draftNotes.length} / {MAX_NOTES_LENGTH}
          </span>
        </div>
        <p className="mt-1 text-xs text-[var(--ink-secondary)]">
          Track missing Memory Capsules per chapter, how much Gil you need for the Ultima Weapon, or
          your favorite three-gun loadout. Saved automatically on this device and synced when signed
          in.
        </p>
        <textarea
          value={draftNotes}
          onChange={(e) => handleChange(e.target.value)}
          onBlur={handleBlur}
          rows={14}
          maxLength={MAX_NOTES_LENGTH}
          placeholder="Example:&#10;- Ch. 3: Re-entered the J-11 east door for the Model Gun right after Protect the Boy!&#10;- Ch. 7 Shera: Stocked up on 1/10th-price ammo&#10;- Ch. 10 Stage Mission 3: Farmed Gold Moogle Dolls (35,000 Gil each) toward the 250,000 Gil Ultima Weapon"
          aria-label="Personal Cerberus Log notes"
          className="doc-input mt-3 w-full rounded-xl p-3.5 font-mono text-xs leading-relaxed"
        />
      </section>

      <section className="space-y-4">
        <div className="doc-card rounded-2xl p-5">
          <h2 className="font-display text-lg font-bold text-[var(--ink-primary)]">
            Cloud Account &amp; Backup Files
          </h2>
          <p className="mt-1 text-xs text-[var(--ink-secondary)]">
            Status:{' '}
            <strong className="font-semibold text-[var(--ink-primary)]">
              {SYNC_STATUS_LABELS[syncStatus]}
            </strong>
          </p>
          <div className="mt-4 space-y-2.5">
            <button type="button" onClick={onOpenAuth} className="btn-primary w-full rounded-xl px-4 py-2.5 text-xs font-semibold">
              Manage Cloud Account
            </button>
            <button type="button" onClick={handleExport} className="btn-secondary w-full rounded-xl px-4 py-2.5 text-xs font-semibold">
              Save Backup File
            </button>
            <input ref={fileInputRef} type="file" accept="application/json,.json" onChange={(e) => void handleImport(e)} className="hidden" />
            <button type="button" onClick={() => fileInputRef.current?.click()} className="btn-secondary w-full rounded-xl px-4 py-2.5 text-xs font-semibold">
              Load Backup File
            </button>
          </div>
          {statusMsg && (
            <p
              role={statusMsg.kind === 'err' ? 'alert' : 'status'}
              className={`mt-3 rounded-lg px-3 py-2 text-xs ${
                statusMsg.kind === 'err'
                  ? 'doc-callout-danger text-[var(--accent-danger)]'
                  : 'doc-callout-proto text-[var(--accent-proto)]'
              }`}
            >
              {statusMsg.text}
            </p>
          )}
        </div>

        <div className="doc-card rounded-2xl p-5">
          <h2 className="font-display text-base font-bold text-[var(--accent-danger)]">
            Reset Saved Progress
          </h2>
          <p className="mt-1 text-xs text-[var(--ink-secondary)]">
            Clears all checked items and notes while keeping your theme and game version settings.
          </p>
          {!confirmReset ? (
            <button type="button" onClick={() => setConfirmReset(true)} className="doc-btn-danger-soft mt-3 w-full rounded-xl px-4 py-2 text-xs font-semibold">
              Reset Checklist Progress…
            </button>
          ) : (
            <div className="mt-3 flex gap-2">
              <button
                type="button"
                onClick={() => {
                  onResetProgress();
                  setConfirmReset(false);
                  setStatusMsg({ kind: 'ok', text: 'Checklist progress cleared.' });
                }}
                className="doc-btn-danger-solid flex-1 rounded-xl px-3 py-2 text-xs font-bold"
              >
                Confirm Reset
              </button>
              <button type="button" onClick={() => setConfirmReset(false)} className="btn-secondary flex-1 rounded-xl px-3 py-2 text-xs font-semibold">
                Cancel
              </button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

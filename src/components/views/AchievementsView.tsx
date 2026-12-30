import { useEffect, useMemo, useState } from 'react';
import {
  RETROACHIEVEMENTS_SUMMARY,
  UNLOCKABLE_MILESTONES,
} from '../../data/achievementsData';
import type { EditionMode, UnlockableMilestoneEntry } from '../../types/guide';
import { SpoilerText } from '../ui/SpoilerText';

interface AchievementsViewProps {
  checked: Record<string, boolean>;
  onToggle: (id: string) => void;
  editionMode: EditionMode;
  spoilerSafe: boolean;
  focusRequest?: { id: string; seq: number } | null;
  onClearFocus?: () => void;
}

const CATS: ('All' | UnlockableMilestoneEntry['category'])[] = [
  'All',
  'Ending & Modes',
  'Galleries',
  'Weapons',
  'Mastery',
  'RetroAchievements',
];

export function AchievementsView({
  checked,
  onToggle,
  editionMode,
  spoilerSafe,
  focusRequest,
  onClearFocus,
}: AchievementsViewProps) {
  const [cat, setCat] = useState<'All' | UnlockableMilestoneEntry['category']>('All');

  useEffect(() => {
    if (!focusRequest) return;
    const id = focusRequest.id;
    setCat('All');
    const timer = window.setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      onClearFocus?.();
    }, 100);
    return () => window.clearTimeout(timer);
  }, [focusRequest, onClearFocus]);

  const filtered = useMemo(() => {
    return UNLOCKABLE_MILESTONES.filter((m) => {
      if (editionMode === 'jp-2006' && m.editionOnly === 'na-pal-intl') return false;
      if (cat !== 'All' && m.category !== cat) return false;
      return true;
    });
  }, [cat, editionMode]);

  const doneCount = filtered.filter((m) => checked[m.id]).length;

  return (
    <div className="space-y-5">
      <div className="doc-card rounded-2xl p-5">
        <p className="text-[11px] font-semibold uppercase tracking-widest text-[var(--accent-crimson)]">
          PS2 Definitive 100% Completion &amp; RetroAchievements Set
        </p>
        <h1 className="font-display text-xl font-bold text-[var(--ink-primary)]">
          Unlockables, Galleries &amp; RetroAchievements ({doneCount}/{filtered.length})
        </h1>

        <div id="ra-summary" className="doc-callout-mako mt-3 rounded-xl p-3.5 text-xs text-[var(--ink-primary)]">
          <p className="font-bold">
            PS2 RetroAchievements Set #{RETROACHIEVEMENTS_SUMMARY.baseSetId} (
            {RETROACHIEVEMENTS_SUMMARY.baseAchievements} Achievements /{' '}
            {RETROACHIEVEMENTS_SUMMARY.basePoints} pts) · Bonus Subset:{' '}
            {RETROACHIEVEMENTS_SUMMARY.subsetName} ({RETROACHIEVEMENTS_SUMMARY.subsetAchievements} /{' '}
            {RETROACHIEVEMENTS_SUMMARY.subsetPoints} pts)
          </p>
          <p className="mt-1 text-[var(--ink-secondary)]">
            {RETROACHIEVEMENTS_SUMMARY.pcsx2Tip}
          </p>
        </div>

        <div className="mt-3 flex flex-wrap gap-1.5">
          {CATS.map((c) => (
            <button
              key={c}
              type="button"
              aria-pressed={cat === c}
              onClick={() => setCat(c)}
              className={`rounded-lg px-2.5 py-1 text-xs font-semibold ${
                cat === c
                  ? 'tab-pill-active'
                  : 'border border-[var(--border-subtle)] bg-[var(--surface-elevated)] text-[var(--ink-secondary)]'
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-3 md:grid-cols-2">
        {filtered.map((m) => (
          <div key={m.id} id={m.id} className="doc-card flex items-start gap-3 rounded-2xl p-4 text-xs">
            <input
              id={`chk-${m.id}`}
              type="checkbox"
              checked={checked[m.id] === true}
              onChange={() => onToggle(m.id)}
              className="mt-1 h-4 w-4 shrink-0 cursor-pointer accent-[var(--accent-crimson)]"
            />
            <div className="min-w-0 flex-1 space-y-1">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <label
                  htmlFor={`chk-${m.id}`}
                  className="cursor-pointer font-display text-sm font-bold text-[var(--ink-primary)]"
                >
                  <SpoilerText text={m.title} spoilerSafe={spoilerSafe} />
                </label>
                <span className="doc-badge-brass rounded px-2 py-0.5 font-mono text-[10px]">
                  {m.category}
                </span>
              </div>
              <p className="text-[var(--ink-primary)]">
                <SpoilerText text={m.requirement} spoilerSafe={spoilerSafe} />
              </p>
              <p className="text-[11px] text-[var(--ink-secondary)]">
                <SpoilerText text={m.tip} spoilerSafe={spoilerSafe} />
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

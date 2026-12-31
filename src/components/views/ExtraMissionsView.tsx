import { useEffect, useMemo, useState } from 'react';
import {
  EX_HARD_CARRYOVER,
  EX_HARD_CHANGES,
  EX_HARD_CHAPTER_NOTES,
  EXTRA_MISSIONS,
} from '../../data/extraMissionsData';
import { resolveSpoilerString } from '../../lib/spoilerText';
import type { EditionMode, ExtraMissionEntry } from '../../types/guide';
import { ExtraMissionsUnlockSchematic } from '../svg/ExtraMissionsUnlockSchematic';
import { SpoilerText } from '../ui/SpoilerText';

interface ExtraMissionsViewProps {
  checked: Record<string, boolean>;
  onToggle: (id: string) => void;
  editionMode: EditionMode;
  spoilerSafe: boolean;
  focusRequest?: { id: string; seq: number } | null;
  onClearFocus?: () => void;
}

const CATS: ('All' | ExtraMissionEntry['category'])[] = [
  'All',
  'Secret (White Capsule)',
  'Cait Sith',
  'Boss Rematch',
  'Standard',
];

export function ExtraMissionsView({
  checked,
  onToggle,
  editionMode,
  spoilerSafe,
  focusRequest,
  onClearFocus,
}: ExtraMissionsViewProps) {
  const [cat, setCat] = useState<'All' | ExtraMissionEntry['category']>('All');
  const [query, setQuery] = useState('');

  useEffect(() => {
    if (!focusRequest) return;
    const id = focusRequest.id;
    setCat('All');
    setQuery('');
    const timer = window.setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      onClearFocus?.();
    }, 100);
    return () => window.clearTimeout(timer);
  }, [focusRequest, onClearFocus]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return EXTRA_MISSIONS.filter((em) => {
      if (cat !== 'All' && em.category !== cat) return false;
      if (!q) return true;
      const safeObj = resolveSpoilerString(em.objective, spoilerSafe).toLowerCase();
      const safeTip = resolveSpoilerString(em.tip, spoilerSafe).toLowerCase();
      return em.name.toLowerCase().includes(q) || safeObj.includes(q) || safeTip.includes(q);
    });
  }, [cat, query, spoilerSafe]);

  const clearedCount = EXTRA_MISSIONS.filter((em) => checked[em.id]).length;

  return (
    <div className="space-y-5">
      <div className="doc-card rounded-2xl p-5">
        <p className="text-[11px] font-semibold uppercase tracking-widest text-[var(--accent-crimson)]">
          NA / PAL / JP International Postgame ({clearedCount}/46 Cleared)
        </p>
        <h1 className="font-display text-xl font-bold text-[var(--ink-primary)]">
          All 46 Extra Missions &amp; Ex-Hard New Game+
        </h1>
        <a href="#ex-hard-chapter-changes" className="mt-2 inline-block text-xs font-semibold text-[var(--accent-mako)] underline">
          Jump to Ex-Hard chapter notes
        </a>
        {editionMode === 'jp-2006' && (
          <div className="doc-callout-brass mt-3 rounded-xl p-3 text-xs text-[var(--ink-primary)]">
            <strong>JP Original (2006) Note:</strong> Extra Missions and Ex-Hard Mode were added in
            NA/PAL (2006) and JP International (2008) to replace the retired PlayOnline Multiplayer
            mode (shut down Sep 29, 2006).
          </div>
        )}
        <div className="mt-3 flex flex-wrap items-center gap-2">
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search Boxemon, Cait Sith, Cactuar, Brotherly Love, Stronghold…"
            aria-label="Filter 46 Extra Missions"
            className="doc-input flex-1 rounded-xl px-3 py-2 text-xs"
          />
          <div className="flex flex-wrap gap-1.5">
            {CATS.map((c) => (
              <button
                key={c}
                type="button"
                aria-pressed={cat === c}
                onClick={() => setCat(c)}
                className={`rounded-lg px-2.5 py-1.5 text-xs font-semibold ${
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
      </div>

      <ExtraMissionsUnlockSchematic />

      <div className="grid gap-3 md:grid-cols-2">
        {filtered.map((em) => (
          <div key={em.id} id={em.id} className="doc-card flex items-start gap-3 rounded-2xl p-4 text-xs">
            <input
              id={`chk-${em.id}`}
              type="checkbox"
              checked={checked[em.id] === true}
              onChange={() => onToggle(em.id)}
              className="mt-1 h-4 w-4 shrink-0 cursor-pointer accent-[var(--accent-crimson)]"
            />
            <div className="min-w-0 flex-1 space-y-1">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <label
                  htmlFor={`chk-${em.id}`}
                  className="cursor-pointer font-display text-sm font-bold text-[var(--ink-primary)]"
                >
                  #{em.number}. {em.name}
                </label>
                <div className="flex items-center gap-1.5">
                  <span
                    className={`rounded px-2 py-0.5 font-mono text-[9.5px] font-bold ${
                      em.category === 'Secret (White Capsule)'
                        ? 'doc-badge-mako'
                        : em.playable === 'Cait Sith'
                          ? 'doc-badge-brass'
                          : 'doc-badge-crimson'
                    }`}
                  >
                    {em.playable} · {em.category}
                  </span>
                </div>
              </div>
              <p className="text-[var(--ink-primary)]">
                <SpoilerText text={em.objective} spoilerSafe={spoilerSafe} />
              </p>
              {em.unlockNote && (
                <p className="font-mono text-[10.5px] font-semibold text-[var(--accent-mako)]">
                  Unlock: {em.unlockNote}
                </p>
              )}
              <p className="text-[11px] text-[var(--ink-secondary)]">
                <SpoilerText text={em.tip} spoilerSafe={spoilerSafe} />
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Ex-Hard Mode & New Game+ Carry-Over */}
      <section className="grid gap-4 lg:grid-cols-2">
        <div className="doc-card rounded-2xl p-5 text-xs">
          <h2 className="font-display text-lg font-bold text-[var(--ink-primary)]">
            Ex-Hard New Game+ Carry-Over Rules
          </h2>
          <div className="mt-3 space-y-2">
            {EX_HARD_CARRYOVER.map((row, idx) => (
              <div
                key={row.element}
                id={`ex-hard-carryover-${idx}`}
                className="flex items-start justify-between gap-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-elevated)] p-3"
              >
                <div>
                  <p className="font-bold text-[var(--ink-primary)]">{row.element}</p>
                  <p className="text-[var(--ink-secondary)]">{row.detail}</p>
                </div>
                <span
                  className={`shrink-0 rounded px-2 py-0.5 font-mono text-[10px] font-bold ${
                    row.carriesOver ? 'doc-badge-proto' : 'doc-badge-danger'
                  }`}
                >
                  {row.carriesOver ? 'CARRIES OVER' : 'RESETS'}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="doc-card rounded-2xl p-5 text-xs">
          <h2 className="font-display text-lg font-bold text-[var(--ink-primary)]">
            What Changes in Ex-Hard Mode
          </h2>
          <ul className="mt-3 list-disc space-y-2 pl-4 text-[var(--ink-primary)]">
            {EX_HARD_CHANGES.map((line, i) => (
              <li key={i}>{line}</li>
            ))}
          </ul>
        </div>
      </section>

      <section id="ex-hard-chapter-changes" className="doc-card rounded-2xl p-5 text-xs">
        <h2 className="font-display text-lg font-bold text-[var(--ink-primary)]">
          Chapter-by-Chapter Ex-Hard Route Differences
        </h2>
        <p className="mt-1 text-[var(--ink-secondary)]">
          Clear Normal or Hard to unlock Ex-Hard. Check what changes in each chapter, from extra
          mission targets to the Manaheart drop in Chapter 6.
        </p>
        <div className="mt-3 grid gap-3 md:grid-cols-2">
          {EX_HARD_CHAPTER_NOTES.map((entry) => (
            <div
              key={entry.id}
              id={entry.id}
              className="rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-elevated)] p-3.5"
            >
              <p className="font-display text-sm font-bold text-[var(--accent-crimson)]">
                {entry.chapter}
              </p>
              <ul className="mt-1.5 list-disc space-y-1 pl-4 text-[var(--ink-primary)]">
                {entry.notes.map((note, idx) => (
                  <li key={idx} className="leading-relaxed">
                    <SpoilerText text={note} spoilerSafe={spoilerSafe} />
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

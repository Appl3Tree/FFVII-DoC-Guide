import { useEffect, useState } from 'react';
import {
  EXTRA_CAPSULE_COLORS,
  G_REPORTS,
  OMEGA_REPORTS,
  S_RANK_METRICS,
} from '../../data/collectiblesData';
import { CHAPTER_META } from '../../data/guideMeta';
import { SpoilerText } from '../ui/SpoilerText';

interface CollectiblesViewProps {
  checked: Record<string, boolean>;
  onToggle: (id: string) => void;
  spoilerSafe: boolean;
  focusRequest?: { id: string; seq: number } | null;
  onClearFocus?: () => void;
}

type CollTab = 'g-reports' | 'capsules' | 's-rank' | 'omega-reports';

export function CollectiblesView({
  checked,
  onToggle,
  spoilerSafe,
  focusRequest,
  onClearFocus,
}: CollectiblesViewProps) {
  const [subTab, setSubTab] = useState<CollTab>('g-reports');

  useEffect(() => {
    if (!focusRequest) return;
    const id = focusRequest.id;
    if (G_REPORTS.some((g) => g.id === id)) setSubTab('g-reports');
    else if (OMEGA_REPORTS.some((o) => o.id === id)) setSubTab('omega-reports');
    else if (S_RANK_METRICS.some((m) => m.id === id)) setSubTab('s-rank');
    else if (id.startsWith('extra-capsule-color-')) setSubTab('capsules');

    const timer = window.setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      onClearFocus?.();
    }, 100);
    return () => window.clearTimeout(timer);
  }, [focusRequest, onClearFocus]);

  return (
    <div className="space-y-5">
      <div className="doc-card rounded-2xl p-5">
        <p className="text-[11px] font-semibold uppercase tracking-widest text-[var(--accent-crimson)]">
          Secret Ending, Event Viewer &amp; S-Rank Mastery
        </p>
        <h1 className="font-display text-xl font-bold text-[var(--ink-primary)]">
          3 G-Reports, 82 Memory Capsules, 10 S-Rank Metrics &amp; 8 Omega Reports
        </h1>
        <div className="mt-3 flex flex-wrap gap-2">
          {[
            { id: 'g-reports', label: `3 G-Reports (${G_REPORTS.filter((g) => checked[g.id]).length}/3)` },
            { id: 'capsules', label: '82 Memory Capsules & 4 Colors' },
            { id: 's-rank', label: '10 S-Rank Evaluation Metrics' },
            { id: 'omega-reports', label: `8 Omega Reports (${OMEGA_REPORTS.filter((o) => checked[o.id]).length}/8)` },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              aria-pressed={subTab === tab.id}
              onClick={() => setSubTab(tab.id as CollTab)}
              className={`rounded-xl px-3 py-1.5 text-xs font-semibold ${
                subTab === tab.id
                  ? 'tab-pill-active'
                  : 'border border-[var(--border-subtle)] bg-[var(--surface-elevated)] text-[var(--ink-secondary)]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {subTab === 'g-reports' && (
        <div className="space-y-4">
          <div className="doc-callout-brass rounded-xl p-4 text-xs text-[var(--ink-primary)]">
            <strong>Secret Ending Rule:</strong> Collect all <strong>3 G-Reports</strong> in a
            single playthrough and defeat the Chapter 12 final boss to unlock the post-credits{' '}
            <SpoilerText
              text="Secret Ending featuring [[SPOILER:the mysterious G-Report figure|Genesis Rhapsodos]]"
              spoilerSafe={spoilerSafe}
            />{' '}
            AND spawn <strong>Memory Capsule #82</strong> in Chapter 12 on your next clear!
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {G_REPORTS.map((gr) => (
              <label key={gr.id} id={gr.id} className="doc-card flex cursor-pointer items-start gap-3 rounded-2xl p-4 text-xs">
                <input
                  type="checkbox"
                  checked={checked[gr.id] === true}
                  onChange={() => onToggle(gr.id)}
                  className="mt-1 h-4 w-4 shrink-0 accent-[var(--accent-crimson)]"
                />
                <div className="space-y-1.5">
                  <span className="doc-badge-crimson rounded px-2 py-0.5 font-mono text-[10px] font-bold">
                    G-REPORT #0{gr.number} · {gr.chapterLabel}
                  </span>
                  <h2 className="font-display text-base font-bold text-[var(--ink-primary)]">
                    {gr.title}
                  </h2>
                  <p className="font-mono text-[11px] text-[var(--accent-brass)]">
                    Coords: {gr.coordinates}
                  </p>
                  <p className="text-[var(--ink-primary)]">{gr.exactLocation}</p>
                  <p className="text-[11px] text-[var(--ink-secondary)]">
                    <strong>Requirement:</strong> {gr.requirement}
                  </p>
                </div>
              </label>
            ))}
          </div>
        </div>
      )}

      {subTab === 'capsules' && (
        <div className="grid gap-4 lg:grid-cols-2">
          <div className="doc-card rounded-2xl p-5 text-xs">
            <h2 className="font-display text-lg font-bold text-[var(--ink-primary)]">
              Main Story: 82 Memory Capsules (Event Viewer)
            </h2>
            <p className="mt-1 text-[var(--ink-secondary)]">
              Stored in a shared database across playthroughs — once shot, never lost! Chapter 7 (
              <em>The Shera</em>) has <strong>0</strong> capsules; Capsule #82 in Chapter 12 unlocks
              only after beating the game with all 3 G-Reports.
            </p>
            <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3">
              {CHAPTER_META.map((ch) => (
                <div
                  key={ch.id}
                  className="rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-elevated)] p-2.5"
                >
                  <p className="font-mono text-[11px] font-bold text-[var(--accent-crimson)]">
                    {ch.shortLabel}
                  </p>
                  <p className="font-display text-base font-bold text-[var(--ink-primary)]">
                    {ch.capsules} Capsules
                  </p>
                  <p className="truncate text-[10px] text-[var(--ink-muted)]">{ch.location}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="doc-card rounded-2xl p-5 text-xs">
            <h2 className="font-display text-lg font-bold text-[var(--ink-primary)]">
              Extra Missions: 4-Color Capsule Rules
            </h2>
            <div className="mt-3 space-y-2.5">
              {EXTRA_CAPSULE_COLORS.map((c, idx) => (
                <div
                  key={c.color}
                  id={`extra-capsule-color-${idx}`}
                  className="rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-elevated)] p-3"
                >
                  <p className="font-bold text-[var(--ink-primary)]">
                    {c.color} → <span className="text-[var(--accent-brass)]">{c.unlocks}</span>
                  </p>
                  <p className="mt-0.5 text-[var(--ink-secondary)]">
                    How to break: <strong>{c.destroyMethod}</strong>
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {subTab === 's-rank' && (
        <div className="grid gap-3 md:grid-cols-2">
          {S_RANK_METRICS.map((m) => (
            <article key={m.id} id={m.id} className="doc-card rounded-2xl p-4 text-xs">
              <div className="flex items-center justify-between gap-2">
                <h2 className="font-display text-base font-bold text-[var(--ink-primary)]">
                  {m.category}
                </h2>
                <span className="doc-badge-brass rounded px-2 py-0.5 font-mono text-[10px] font-bold">
                  Ch. 1 S: {m.ch1Benchmark}
                </span>
              </div>
              <p className="mt-1 text-[var(--ink-secondary)]">{m.rule}</p>
              <p className="mt-1.5 text-[var(--ink-primary)]">
                <strong>S-Rank Tip:</strong> {m.tip}
              </p>
            </article>
          ))}
        </div>
      )}

      {subTab === 'omega-reports' && (
        <div className="doc-card rounded-2xl p-5 text-xs">
          <p className="mb-3 text-[var(--ink-secondary)]">
            All <strong>8 Omega Reports</strong> are optional lore files expanding on Lucrecia&apos;s
            research (they do <em>not</em> gate the Secret Ending — only the 3 G-Reports do).
          </p>
          <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
            {OMEGA_REPORTS.map((o) => (
              <div
                key={o.id}
                id={o.id}
                className="flex items-start gap-2.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-elevated)] p-3"
              >
                <input
                  id={`chk-${o.id}`}
                  type="checkbox"
                  checked={checked[o.id] === true}
                  onChange={() => onToggle(o.id)}
                  className="mt-0.5 h-3.5 w-3.5 shrink-0 cursor-pointer accent-[var(--accent-crimson)]"
                />
                <div>
                  <label
                    htmlFor={`chk-${o.id}`}
                    className="block cursor-pointer font-mono text-[11px] font-bold text-[var(--accent-crimson)]"
                  >
                    Omega Report #{o.number} ({o.chapterLabel})
                  </label>
                  <p className="mt-0.5 text-[var(--ink-secondary)]">
                    <SpoilerText text={o.locationNote} spoilerSafe={spoilerSafe} />
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

import { useEffect, useState } from 'react';
import { MEMORY_CAPSULES } from '../../data/capsulesData';
import {
  CUMULATIVE_S_RANK_SUMMARY,
  EX_HARD_S_RANK_LIST,
  EXTRA_CAPSULE_COLORS,
  G_REPORTS,
  NORMAL_HARD_S_RANK_LIST,
  OMEGA_REPORTS,
  S_RANK_METRICS,
  S_RANK_POINT_FORMULA,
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

const CAPSULE_CHAPTER_GROUPS: { id: string; label: string; start: number; end: number }[] = [
  { id: 'ch1', label: 'Ch. 1: Kalm (#1–8)', start: 1, end: 8 },
  { id: 'ch2', label: 'Ch. 2: Wastes (#9–11)', start: 9, end: 11 },
  { id: 'ch3', label: 'Ch. 3: Edge (#12–18)', start: 12, end: 18 },
  { id: 'ch4', label: 'Ch. 4: WRO HQ (#19–22)', start: 19, end: 22 },
  { id: 'ch5', label: 'Ch. 5: Manor (#23–30)', start: 23, end: 30 },
  { id: 'ch6', label: 'Ch. 6: Mountain Pass (#31–40)', start: 31, end: 40 },
  { id: 'ch8-1', label: 'Ch. 8-1: Train Graveyard (#41–49)', start: 41, end: 49 },
  { id: 'ch8-2', label: 'Ch. 8-2: Central Complex (#50–54)', start: 50, end: 54 },
  { id: 'ch9', label: 'Ch. 9: Shinra Building (#55–59)', start: 55, end: 59 },
  { id: 'ch10', label: 'Ch. 10: Deepground (#60–74)', start: 60, end: 74 },
  { id: 'ch11', label: 'Ch. 11: Reactor 0 (#75–80)', start: 75, end: 80 },
  { id: 'ch12-1', label: 'Ch. 12-1: Midgar Sky (#81–82)', start: 81, end: 82 },
];


export function CollectiblesView({
  checked,
  onToggle,
  spoilerSafe,
  focusRequest,
  onClearFocus,
}: CollectiblesViewProps) {
  const [subTab, setSubTab] = useState<CollTab>('g-reports');
  const [sRankMode, setSRankMode] = useState<'normal-hard' | 'ex-hard'>('normal-hard');
  const activeSRankList =
    sRankMode === 'normal-hard' ? NORMAL_HARD_S_RANK_LIST : EX_HARD_S_RANK_LIST;

  useEffect(() => {
    if (!focusRequest) return;
    const id = focusRequest.id;
    if (G_REPORTS.some((g) => g.id === id)) setSubTab('g-reports');
    else if (OMEGA_REPORTS.some((o) => o.id === id)) setSubTab('omega-reports');
    else if (id === 'srank-tables' || S_RANK_METRICS.some((m) => m.id === id)) setSubTab('s-rank');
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
          Hidden Pickups &amp; Chapter Scores
        </p>
        <h1 className="font-display text-xl font-bold text-[var(--ink-primary)]">
          Reports, Memory Capsules &amp; S-Ranks
        </h1>
        <div className="mt-3 flex flex-wrap gap-2">
          {[
            { id: 'g-reports', label: `3 G-Reports (${G_REPORTS.filter((g) => checked[g.id]).length}/3)` },
            { id: 'capsules', label: '82 Memory Capsules & 4 Colors' },
            { id: 's-rank', label: 'S-Rank Scores' },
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
            />. Then replay the Advent Chaos checkpoint in Chapter 12, Part 1 to find{' '}
            <strong>Memory Capsule #82</strong>.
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
        <div className="space-y-4">
          <div className="grid gap-4 lg:grid-cols-2">
            <div className="doc-card rounded-2xl p-5 text-xs">
              <h2 className="font-display text-lg font-bold text-[var(--ink-primary)]">
                Main Story: 82 Memory Capsules (Event Viewer)
              </h2>
              <p className="mt-1 text-[var(--ink-secondary)]">
                Memory Capsules stay saved across every playthrough — once you shoot one, you never
                lose it. Chapter 7 (<em>The Shera</em>) has <strong>0</strong> capsules, and Capsule
                #82 in Chapter 12-1 appears only after beating the game with all 3 G-Reports. Every
                aim spot also appears right where you need it in the Walkthrough tab.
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

          <div className="doc-card rounded-2xl p-5 text-xs">
            <h2 className="font-display text-lg font-bold text-[var(--ink-primary)]">
              All 82 Individual Memory Capsule Aim Spots (Collection Order)
            </h2>
            <p className="mt-1 text-[var(--ink-secondary)]">
              Listed in the exact order you can shoot them during the story. Expand any chapter
              below to view every aim spot.
            </p>
            <div className="mt-3 space-y-2">
              {CAPSULE_CHAPTER_GROUPS.map((grp) => {
                const nums: number[] = [];
                for (let n = grp.start; n <= grp.end; n += 1) nums.push(n);
                return (
                  <details
                    key={grp.id}
                    className="rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-elevated)] p-3"
                  >
                    <summary className="cursor-pointer font-mono text-xs font-bold text-[var(--accent-crimson)]">
                      {grp.label} ({nums.length} total)
                    </summary>
                    <ul className="mt-2.5 space-y-1.5 border-t border-[var(--border-subtle)] pt-2.5">
                      {nums.map((num) => {
                        const spot = MEMORY_CAPSULES[num as keyof typeof MEMORY_CAPSULES];
                        return (
                          <li key={num} className="leading-relaxed text-[var(--ink-primary)]">
                            <span className="font-mono font-bold text-[var(--accent-brass)]">
                              #{num}
                            </span>{' '}
                            <span className="font-semibold">({spot.sector}):</span> {spot.aim}
                          </li>
                        );
                      })}
                    </ul>
                  </details>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {subTab === 's-rank' && (
        <div className="space-y-4">
          <div className="grid gap-3 md:grid-cols-2">
            {S_RANK_METRICS.map((m) => (
              <article key={m.id} id={m.id} className="doc-card rounded-2xl p-4 text-xs">
                <div className="flex items-center justify-between gap-2">
                  <h2 className="font-display text-base font-bold text-[var(--ink-primary)]">
                    {m.category}
                  </h2>
                  <span className="doc-badge-brass rounded px-2 py-0.5 font-mono text-[10px] font-bold">
                    Ch. 1 Ex-Hard S: {m.ch1Benchmark}
                  </span>
                </div>
                <p className="mt-1 text-[var(--ink-secondary)]">{m.rule}</p>
                <p className="mt-1.5 text-[var(--ink-primary)]">
                  <strong>S-Rank Tip:</strong> {m.tip}
                </p>
              </article>
            ))}
          </div>

          <div className="doc-callout-brass rounded-xl p-4 text-xs text-[var(--ink-primary)]">
            <p className="font-semibold">{S_RANK_POINT_FORMULA.categoryPoints}</p>
            <p className="mt-1 font-mono text-[11px] text-[var(--accent-brass)]">
              {S_RANK_POINT_FORMULA.overallCutoffs}
            </p>
            <p className="mt-1 text-[var(--ink-secondary)]">{S_RANK_POINT_FORMULA.note}</p>
          </div>

          <div id="srank-tables" className="doc-card rounded-2xl p-5 text-xs">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="font-display text-lg font-bold text-[var(--ink-primary)]">
                  All 13 Scored Stages —{' '}
                  {sRankMode === 'normal-hard'
                    ? 'Normal & Hard S-Rank Threshold Table'
                    : 'Ex-Hard S-Rank Threshold Table'}
                </h2>
                <p className="mt-1 text-[var(--ink-secondary)]">
                  Chapter 7 (<em>The Shera</em>) has no score screen, and{' '}
                  <strong>Times KO’d</strong> is always <strong>0</strong> for S-Rank. Hitting the
                  exact number counts as an S in-game; cells marked with <strong>*</strong> or{' '}
                  <strong>(reported)</strong> are explained in the notes below.
                </p>
              </div>
              <div role="group" aria-label="Select S-Rank difficulty table" className="flex gap-1.5">
                <button
                  type="button"
                  aria-pressed={sRankMode === 'normal-hard'}
                  onClick={() => setSRankMode('normal-hard')}
                  className={`rounded-xl px-3 py-1.5 text-xs font-semibold ${
                    sRankMode === 'normal-hard'
                      ? 'tab-pill-active'
                      : 'border border-[var(--border-subtle)] bg-[var(--surface-elevated)] text-[var(--ink-secondary)]'
                  }`}
                >
                  Normal &amp; Hard
                </button>
                <button
                  type="button"
                  aria-pressed={sRankMode === 'ex-hard'}
                  onClick={() => setSRankMode('ex-hard')}
                  className={`rounded-xl px-3 py-1.5 text-xs font-semibold ${
                    sRankMode === 'ex-hard'
                      ? 'tab-pill-active'
                      : 'border border-[var(--border-subtle)] bg-[var(--surface-elevated)] text-[var(--ink-secondary)]'
                  }`}
                >
                  Ex-Hard
                </button>
              </div>
            </div>
            <div className="mt-3 overflow-x-auto">
              <table className="w-full min-w-[760px] border-collapse text-left font-mono text-[11px] tabular-nums">
                <thead>
                  <tr className="border-b border-[var(--border-strong)] text-[var(--accent-brass)]">
                    <th scope="col" className="py-2 pr-3">Stage</th>
                    <th scope="col" className="whitespace-nowrap px-2 py-2">Targets</th>
                    <th scope="col" className="whitespace-nowrap px-2 py-2">Accuracy</th>
                    <th scope="col" className="whitespace-nowrap px-2 py-2">Damage</th>
                    <th scope="col" className="whitespace-nowrap px-2 py-2">Crits</th>
                    <th scope="col" className="whitespace-nowrap px-2 py-2">Chains</th>
                    <th scope="col" className="whitespace-nowrap px-2 py-2">Items</th>
                    <th scope="col" className="whitespace-nowrap px-2 py-2">Magic</th>
                    <th scope="col" className="whitespace-nowrap px-2 py-2">Mako</th>
                    <th scope="col" className="whitespace-nowrap px-2 py-2">Time</th>
                  </tr>
                </thead>
                <tbody>
                  {activeSRankList.map((row) => (
                    <tr
                      key={row.stage}
                      className="border-b border-[var(--border-subtle)] text-[var(--ink-primary)] last:border-none"
                    >
                      <td className="whitespace-nowrap py-2 pr-3 font-sans font-semibold">
                        {row.stageLabel}
                      </td>
                      <td className="whitespace-nowrap px-2 py-2">{row.targets}</td>
                      <td className="whitespace-nowrap px-2 py-2">{row.accuracy}</td>
                      <td className="whitespace-nowrap px-2 py-2">{row.damage}</td>
                      <td className="whitespace-nowrap px-2 py-2">{row.crits}</td>
                      <td className="whitespace-nowrap px-2 py-2">{row.chains}</td>
                      <td className="whitespace-nowrap px-2 py-2">{row.items}</td>
                      <td className="whitespace-nowrap px-2 py-2">{row.magic}</td>
                      <td className="whitespace-nowrap px-2 py-2">{row.mako}</td>
                      <td className="whitespace-nowrap px-2 py-2">{row.time}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <details className="mt-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-elevated)] p-3">
              <summary className="cursor-pointer font-mono text-xs font-bold text-[var(--accent-crimson)]">
                {sRankMode === 'normal-hard'
                  ? 'Stage Notes & Mako Counts (Normal & Hard)'
                  : 'Ex-Hard Changes & Stage Notes'}
              </summary>
              <ul className="mt-2 space-y-1.5 border-t border-[var(--border-subtle)] pt-2 text-[var(--ink-secondary)]">
                {activeSRankList.map((row) =>
                  row.normalHardNote ? (
                    <li key={row.stage}>
                      <strong className="text-[var(--ink-primary)]">{row.stageLabel}:</strong>{' '}
                      {row.normalHardNote}
                    </li>
                  ) : null,
                )}
                <li>
                  <strong className="text-[var(--ink-primary)]">Original JP (2006) Note:</strong>{' '}
                  The original Japanese release graded <em>Limit Break Used</em> instead of{' '}
                  <em>Magic Cast</em> and used stricter damage/item cutoffs (for example, Ch. 1 Hard
                  required ≤599 Damage and 0 Items Used).
                </li>
              </ul>
            </details>
            <div className="mt-3 space-y-1 rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-elevated)] p-3 font-mono text-[11px] text-[var(--ink-secondary)]">
              <p>
                <strong className="text-[var(--ink-primary)]">Cumulative S (Normal/Hard):</strong>{' '}
                {CUMULATIVE_S_RANK_SUMMARY.normalHard}
              </p>
              <p>
                <strong className="text-[var(--ink-primary)]">Cumulative S (Ex-Hard):</strong>{' '}
                {CUMULATIVE_S_RANK_SUMMARY.exHard}
              </p>
            </div>
          </div>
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

import { useEffect, useState } from 'react';
import {
  GUN_PARTS,
  LIMIT_BREAK_INFO,
  MATERIA_LIST,
  WEAPON_FRAMES,
} from '../../data/weaponsData';
import type { EditionMode } from '../../types/guide';
import { WeaponCustomizationTreeSchematic } from '../svg/WeaponCustomizationTreeSchematic';
import { SpoilerText } from '../ui/SpoilerText';

interface WeaponsViewProps {
  editionMode: EditionMode;
  spoilerSafe: boolean;
  focusRequest?: { id: string; seq: number } | null;
  onClearFocus?: () => void;
}

type GunTab = 'frames' | 'parts' | 'materia';

export function WeaponsView({
  editionMode,
  spoilerSafe,
  focusRequest,
  onClearFocus,
}: WeaponsViewProps) {
  const [subTab, setSubTab] = useState<GunTab>('frames');
  const isJp = editionMode === 'jp-2006';

  useEffect(() => {
    if (!focusRequest) return;
    const id = focusRequest.id;
    if (GUN_PARTS.some((p) => p.id === id)) setSubTab('parts');
    else if (id === 'limit-break-info' || MATERIA_LIST.some((m) => m.id === id)) setSubTab('materia');
    else if (WEAPON_FRAMES.some((f) => f.id === id)) setSubTab('frames');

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
          How to Build and Upgrade Your Guns
        </p>
        <h1 className="font-display text-xl font-bold text-[var(--ink-primary)]">
          Gun Frames, Parts, Materia &amp; Limit Breaks
        </h1>
        <div className="mt-3 flex flex-wrap gap-2">
          {[
            { id: 'frames', label: `Weapon Frames (${WEAPON_FRAMES.length})` },
            { id: 'parts', label: `Barrels, Options & Pendants (${GUN_PARTS.length})` },
            { id: 'materia', label: 'Fire / Blizzard / Thunder & Limit Breaks' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              aria-pressed={subTab === tab.id}
              onClick={() => setSubTab(tab.id as GunTab)}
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

      <WeaponCustomizationTreeSchematic />

      {subTab === 'frames' && (
        <div className="grid gap-3 md:grid-cols-2">
          <div className="doc-card rounded-2xl p-4 text-xs text-[var(--ink-secondary)] md:col-span-2">
            <p>
              <strong>Stats:</strong> WT is weight, SPD is firing speed, POW is power, and RNG is
              range. Accuracy is listed at short, medium, and long range, and Mag is the number of
              rounds in the magazine.
            </p>
            {isJp && (
              <p className="mt-1.5">
                These numbers are for the later releases. Some frame stats differ in the original
                Japanese release, which does not have the Magazine upgrade branch.
              </p>
            )}
          </div>
          {WEAPON_FRAMES.map((frame) => (
            <article key={frame.id} id={frame.id} className="doc-card rounded-2xl p-4 text-xs">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="font-display text-base font-bold text-[var(--ink-primary)]">
                  {frame.name}
                </h2>
                <span className="doc-badge-crimson rounded px-2 py-0.5 font-mono text-[10px] font-bold">
                  {frame.family}
                  {frame.branch ? ` · ${frame.branch}` : ''}
                </span>
              </div>
              <p className="mt-1 font-mono text-[11px] text-[var(--accent-brass)]">
                {frame.statsSummary}
              </p>
              <p className="mt-1 text-[var(--ink-secondary)]">
                <strong>Cost:</strong> {frame.upgradeCost} · <strong>Unlock:</strong>{' '}
                <SpoilerText text={frame.acquisition} spoilerSafe={spoilerSafe} />
              </p>
              <p className="mt-1 text-[var(--ink-primary)]">
                <SpoilerText text={frame.role} spoilerSafe={spoilerSafe} />
              </p>
            </article>
          ))}
        </div>
      )}

      {subTab === 'parts' && (
        <div className="grid gap-3 md:grid-cols-2">
          {GUN_PARTS.map((part) => (
            <article key={part.id} id={part.id} className="doc-card rounded-2xl p-4 text-xs">
              <div className="flex items-center justify-between gap-2">
                <h2 className="font-display text-base font-bold text-[var(--ink-primary)]">
                  {part.name}
                </h2>
                <span className="doc-badge-mako rounded px-2 py-0.5 font-mono text-[10px] font-bold">
                  {part.slot} · WT {part.weight}
                </span>
              </div>
              <p className="mt-1 font-mono text-[11px] text-[var(--accent-brass)]">
                {part.upgradeLadder}
              </p>
              <p className="mt-1 text-[var(--ink-primary)]">{part.effect}</p>
            </article>
          ))}
        </div>
      )}

      {subTab === 'materia' && (
        <div className="space-y-4">
          <div className="grid gap-4 md:grid-cols-3">
            {MATERIA_LIST.map((m) => (
              <article key={m.id} id={m.id} className="doc-card rounded-2xl p-4 text-xs">
                <h2 className="font-display text-base font-bold text-[var(--ink-primary)]">
                  {m.name} Materia
                </h2>
                <p className="mt-1 text-[var(--ink-secondary)]">{m.behavior}</p>
                <p className="mt-2 font-mono text-[11px] text-[var(--accent-brass)]">
                  Power (Lv.1/2/3): {m.powerByLevel}
                </p>
                <p className="mt-1 font-mono text-[11px] text-[var(--accent-mako)]">
                  MP Cost ({isJp ? 'JP 2006' : 'NA/PAL Int’l'}):{' '}
                  {isJp ? m.mpJp2006 : m.mpNaPal} (Max MP = 100)
                </p>
                <p className="mt-1.5 text-[var(--ink-primary)]">{m.bestUse}</p>
              </article>
            ))}
          </div>

          <div id="limit-break-info" className="doc-card rounded-2xl p-5 text-xs">
            <h2 className="font-display text-lg font-bold text-[var(--ink-primary)]">
              {LIMIT_BREAK_INFO.title}
            </h2>
            <p className="mt-1.5 text-[var(--ink-secondary)]">{LIMIT_BREAK_INFO.summary}</p>
            <p className="mt-2 text-[var(--ink-primary)]">
              <strong>{LIMIT_BREAK_INFO.naPalRule}</strong>
            </p>
            <p className="mt-1 text-[var(--ink-secondary)]">{LIMIT_BREAK_INFO.jp2006Rule}</p>
            <div className="mt-3 grid gap-2.5 md:grid-cols-2">
              {LIMIT_BREAK_INFO.forms.map((form) => (
                <div
                  key={form.id}
                  className="rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-elevated)] p-3"
                >
                  <p className="font-display text-sm font-bold text-[var(--ink-primary)]">
                    <SpoilerText text={form.name} spoilerSafe={spoilerSafe} />
                  </p>
                  <p className="mt-1 text-[11px] text-[var(--accent-brass)]">
                    Trigger: {form.trigger} · {form.availability}
                  </p>
                  <p className="mt-1 text-[var(--ink-secondary)]">
                    <SpoilerText text={form.effects} spoilerSafe={spoilerSafe} />
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

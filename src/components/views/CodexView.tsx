import { useEffect, useMemo, useState } from 'react';
import { BESTIARY_ENTRIES, JUKEBOX_SECTIONS } from '../../data/encyclopediaData';
import { resolveSpoilerString } from '../../lib/spoilerText';
import { SpoilerText } from '../ui/SpoilerText';

interface CodexViewProps {
  spoilerSafe: boolean;
  focusRequest?: { id: string; seq: number } | null;
  onClearFocus?: () => void;
}

type CodexTab = 'bestiary' | 'jukebox';

export function CodexView({ spoilerSafe, focusRequest, onClearFocus }: CodexViewProps) {
  const [section, setSection] = useState<CodexTab>('bestiary');
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<string>('all');

  useEffect(() => {
    if (!focusRequest) return;
    const id = focusRequest.id;
    if (JUKEBOX_SECTIONS.some((j) => j.id === id)) {
      setSection('jukebox');
      setQuery('');
    } else if (BESTIARY_ENTRIES.some((b) => b.id === id)) {
      setSection('bestiary');
      setCategory('all');
      setQuery('');
    }
    const timer = window.setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      onClearFocus?.();
    }, 100);
    return () => window.clearTimeout(timer);
  }, [focusRequest, onClearFocus]);

  const filteredBestiary = useMemo(() => {
    const q = query.trim().toLowerCase();
    return BESTIARY_ENTRIES.filter((entry) => {
      if (category !== 'all' && entry.category !== category) return false;
      if (!q) return true;
      const visibleName = spoilerSafe && entry.spoilerAlias ? entry.spoilerAlias : entry.name;
      const visibleTactics = resolveSpoilerString(entry.tactics, spoilerSafe);
      return (
        visibleName.toLowerCase().includes(q) ||
        entry.chapters.toLowerCase().includes(q) ||
        entry.weakPoint.toLowerCase().includes(q) ||
        visibleTactics.toLowerCase().includes(q) ||
        (entry.referenceTip !== undefined &&
          resolveSpoilerString(entry.referenceTip, spoilerSafe).toLowerCase().includes(q))
      );
    });
  }, [query, category, spoilerSafe]);

  const filteredJukebox = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return JUKEBOX_SECTIONS;
    return JUKEBOX_SECTIONS.filter(
      (s) =>
        s.title.toLowerCase().includes(q) ||
        s.items.some(
          (i) => i.name.toLowerCase().includes(q) || i.detail.toLowerCase().includes(q),
        ),
    );
  }, [query]);

  return (
    <div className="space-y-5">
      <div className="doc-card rounded-2xl p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-widest text-[var(--accent-crimson)]">
              Enemy Weak Points &amp; Shop Prices
            </p>
            <h1 className="font-display text-xl font-bold text-[var(--ink-primary)]">
              Bestiary ({BESTIARY_ENTRIES.length} Bosses &amp; Foes) &amp; Jukebox Terminals
            </h1>
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              aria-pressed={section === 'bestiary'}
              onClick={() => {
                setSection('bestiary');
                setCategory('all');
              }}
              className={`rounded-xl px-3 py-1.5 text-xs font-semibold ${
                section === 'bestiary'
                  ? 'tab-pill-active'
                  : 'border border-[var(--border-subtle)] bg-[var(--surface-elevated)] text-[var(--ink-secondary)]'
              }`}
            >
              Bestiary ({BESTIARY_ENTRIES.length})
            </button>
            <button
              type="button"
              aria-pressed={section === 'jukebox'}
              onClick={() => setSection('jukebox')}
              className={`rounded-xl px-3 py-1.5 text-xs font-semibold ${
                section === 'jukebox'
                  ? 'tab-pill-active'
                  : 'border border-[var(--border-subtle)] bg-[var(--surface-elevated)] text-[var(--ink-secondary)]'
              }`}
            >
              Jukebox Terminals ({JUKEBOX_SECTIONS.length})
            </button>
          </div>
        </div>

        <div className="mt-3 flex flex-wrap items-center gap-2">
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={
              section === 'bestiary'
                ? 'Search Dragonfly, Beast Soldier, Red Saucer, Twin Sentry, Chopper, Cactuar…'
                : 'Search Limit Breaker, Auto Reloader, Manasoul, Shera Ammo…'
            }
            aria-label="Filter Bestiary or Jukebox"
            className="doc-input min-w-[220px] flex-1 rounded-xl px-3 py-2 text-xs"
          />
          {section === 'bestiary' && (
            <div
              role="group"
              aria-label="Filter bestiary by category"
              className="flex flex-wrap gap-1.5"
            >
              {[
                'all',
                'Story Boss',
                'Deepground Troops',
                'Turrets & Security',
                'Mechs & Aircraft',
                'Wildlife & Mutants',
              ].map((cat) => (
                <button
                  key={cat}
                  type="button"
                  aria-pressed={category === cat}
                  onClick={() => setCategory(cat)}
                  className={`rounded-lg px-2.5 py-1.5 text-xs font-semibold ${
                    category === cat
                      ? 'tab-pill-active'
                      : 'border border-[var(--border-subtle)] bg-[var(--surface-elevated)] text-[var(--ink-secondary)]'
                  }`}
                >
                  {cat === 'all' ? 'All' : cat}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {section === 'bestiary' ? (
        <div className="grid gap-3 md:grid-cols-2">
          <div className="doc-card space-y-1.5 rounded-2xl p-4 text-xs text-[var(--ink-secondary)] md:col-span-2">
            <p>
              <strong className="text-[var(--ink-primary)]">Enemy HP:</strong> The PS2 game does
              not display numeric enemy HP, and no official PS2 HP table is published. Use the weak
              points and attack tips below to plan your fights.
            </p>
            <p>
              <strong className="text-[var(--ink-primary)]">Stage Hazards (Non-Bestiary):</strong>{' '}
              Manned Gun Turrets (snipe the soldier operating them), Red Proximity / Surveillance
              Mines (shoot to clear barriers or score Ch. 9’s 99-point lift), and Blue/White Laser
              Barricades (open with Cardkeys or by clearing the room) are stage hazards rather than
              separate enemy types.
            </p>
          </div>
          {filteredBestiary.map((entry) => {
            const nameText =
              spoilerSafe && entry.spoilerAlias
                ? `[[SPOILER:${entry.spoilerAlias}|${entry.name}]]`
                : entry.name;
            return (
              <article key={entry.id} id={entry.id} className="doc-card rounded-2xl p-4 text-xs">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h2 className="font-display text-base font-bold text-[var(--ink-primary)]">
                    <SpoilerText text={nameText} spoilerSafe={spoilerSafe} />
                  </h2>
                  <span className="doc-badge-crimson rounded px-2 py-0.5 font-mono text-[10px] font-bold">
                    {entry.category}
                  </span>
                </div>
                <p className="mt-1 font-mono text-[11px] text-[var(--accent-brass)]">
                  {entry.chapters} · Weak Point: {entry.weakPoint}
                </p>
                <p className="mt-1 text-[var(--ink-secondary)]">
                  <strong className="text-[var(--ink-primary)]">Key Attacks:</strong>{' '}
                  <SpoilerText text={entry.keyAttacks} spoilerSafe={spoilerSafe} />
                </p>
                <p className="mt-1 text-[var(--ink-primary)]">
                  <SpoilerText text={entry.tactics} spoilerSafe={spoilerSafe} />
                </p>
                {entry.referenceTip && (
                  <p className="mt-1 text-[11px] text-[var(--accent-mako)]">
                    <SpoilerText text={entry.referenceTip} spoilerSafe={spoilerSafe} />
                  </p>
                )}
              </article>
            );
          })}
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {filteredJukebox.map((sec) => (
            <article key={sec.id} id={sec.id} className="doc-card rounded-2xl p-4 text-xs">
              <h2 className="font-display text-base font-bold text-[var(--ink-primary)]">
                {sec.title}
              </h2>
              <p className="mt-0.5 text-[11px] text-[var(--accent-mako)]">{sec.note}</p>
              <ul className="mt-2.5 space-y-1.5">
                {sec.items.map((item) => (
                  <li
                    key={item.name}
                    className="doc-divider-row flex items-center justify-between gap-2 pb-1 last:border-none"
                  >
                    <span className="text-[var(--ink-primary)]">
                      {item.name}{' '}
                      <span className="text-[var(--ink-muted)]">({item.detail})</span>
                    </span>
                    <span className="shrink-0 font-mono font-semibold text-[var(--accent-brass)]">
                      {item.cost}
                    </span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}

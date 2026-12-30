interface ChaptersAndSecretEndingSchematicProps {
  spoilerSafe: boolean;
  onSelectStop?: (stopId: string) => void;
}

export function ChaptersAndSecretEndingSchematic({
  spoilerSafe,
  onSelectStop,
}: ChaptersAndSecretEndingSchematicProps) {
  const secretLabel = spoilerSafe ? 'Secret Ending + #82' : 'Genesis Ending + #82';
  const ch12Sub = spoilerSafe ? 'Death Penalty · Final Boss' : 'Chaos · Omega Weiss';

  const nodes: {
    id: string;
    stopId: string;
    title: string;
    sub: string;
    badge: string;
    x: number;
    y: number;
    w: number;
    accent: string;
  }[] = [
    { id: 'ch1', stopId: 'wt-ch01-kalm', title: 'Ch. 1–2 · Kalm & Wastes', sub: '11 Capsules · Dragonfly · Hound', badge: 'Thunder Materia (Ch. 2)', x: 18, y: 48, w: 222, accent: 'var(--accent-crimson)' },
    { id: 'ch3', stopId: 'wt-ch03-silent-edge', title: 'Ch. 3–4 · Edge & WRO', sub: '11 Capsules · Shelke · Azul', badge: 'MODEL GUN (CH. 3)!', x: 256, y: 48, w: 222, accent: 'var(--accent-brass)' },
    { id: 'ch5', stopId: 'wt-ch05-shinra-manor', title: 'Ch. 5–6 · Manor & Pass', sub: '18 Capsules · Cait Sith Stealth', badge: 'Omega Reports #1–4', x: 494, y: 48, w: 222, accent: 'var(--accent-mako)' },
    { id: 'ch7', stopId: 'wt-ch07-shera', title: 'Ch. 7 · The Shera', sub: '0 Capsules · Briefing Hub', badge: '1/10th Ammo Stock-Up!', x: 732, y: 48, w: 210, accent: 'var(--accent-proto)' },
    { id: 'ch8', stopId: 'wt-ch08-1-train-graveyard', title: 'Ch. 8 · Midgar Complex', sub: '14 Capsules · Adjusters · Rosso', badge: 'G-REPORT #01 (40s Gate)', x: 18, y: 174, w: 294, accent: 'var(--accent-crimson)' },
    { id: 'ch10', stopId: 'wt-ch09-shinra-building', title: 'Ch. 9–11 · Shinra & Reactor 0', sub: '26 Capsules · Arch Azul · Nero', badge: 'G-REPORTS #02 (N10) & #03 (C6)', x: 334, y: 174, w: 300, accent: 'var(--accent-brass)' },
    { id: 'ch12', stopId: 'wt-ch12-1-crystal-feelers', title: 'Ch. 12 · Omega & Finale', sub: ch12Sub, badge: secretLabel, x: 656, y: 174, w: 286, accent: 'var(--accent-proto)' },
  ];

  return (
    <div className="doc-card overflow-hidden rounded-2xl p-4">
      <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-widest text-[var(--accent-crimson)]">
            Verified 12-Chapter &amp; Secret Ending Roadmap
          </p>
          <h3 className="font-display text-base font-bold text-[var(--ink-primary)]">
            Ch. 3 Model Gun → 3 G-Reports → 82 Memory Capsules &amp; Secret Ending
          </h3>
        </div>
        <span className="rounded-full border border-[var(--border-subtle)] bg-[var(--surface-elevated)] px-2.5 py-0.5 font-mono text-[11px] text-[var(--ink-secondary)]">
          Capsules Persist Across All Playthroughs
        </span>
      </div>

      <div className="overflow-x-auto pb-1">
        <svg
          viewBox="0 0 960 278"
          className="h-auto min-w-[680px] w-full"
          role="group"
          aria-label="Interactive 12-Chapter Dirge of Cerberus roadmap highlighting Model Gun in Ch. 3, Shera 1/10th ammo in Ch. 7, G-Reports #01 to #03 in Ch. 8-11, and Ch. 12 Secret Ending"
        >
          <defs>
            <marker id="doc-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent-crimson)" />
            </marker>
          </defs>

          <text x="18" y="28" className="svg-title" fontSize="11.5">
            ACT I (CH. 1–7): KALM, MODEL GUN PICKUP, CAIT SITH STEALTH &amp; SHERA AMMO HUB
          </text>
          <text x="192" y="158" className="svg-title" fontSize="11.5">
            ACT II (CH. 8–12): ALL 3 G-REPORTS, ULTIMA WEAPON UNLOCK &amp; SECRET ENDING
          </text>

          <path d="M 240 85 L 252 85" className="svg-crimson-stroke" strokeWidth="1.6" markerEnd="url(#doc-arr)" />
          <path d="M 478 85 L 490 85" className="svg-crimson-stroke" strokeWidth="1.6" markerEnd="url(#doc-arr)" />
          <path d="M 716 85 L 728 85" className="svg-crimson-stroke" strokeWidth="1.6" markerEnd="url(#doc-arr)" />
          <path d="M 837 122 L 837 138 L 165 138 L 165 170" fill="none" className="svg-brass-stroke" strokeWidth="1.6" strokeDasharray="5 3" markerEnd="url(#doc-arr)" />
          <path d="M 312 211 L 330 211" className="svg-crimson-stroke" strokeWidth="1.6" markerEnd="url(#doc-arr)" />
          <path d="M 634 211 L 652 211" className="svg-crimson-stroke" strokeWidth="1.6" markerEnd="url(#doc-arr)" />

          {nodes.map((n) => (
            <g
              key={n.id}
              onClick={() => onSelectStop?.(n.stopId)}
              onKeyDown={(e) => {
                if (onSelectStop && (e.key === 'Enter' || e.key === ' ')) {
                  e.preventDefault();
                  onSelectStop(n.stopId);
                }
              }}
              role={onSelectStop ? 'button' : undefined}
              tabIndex={onSelectStop ? 0 : undefined}
              aria-label={onSelectStop ? `Jump to walkthrough at ${n.title}` : undefined}
              className={onSelectStop ? 'svg-interactive-node cursor-pointer' : undefined}
            >
              <rect x={n.x} y={n.y} width={n.w} height="74" rx="10" className="svg-node-bg" strokeWidth="1.4" />
              <rect x={n.x} y={n.y} width={n.w} height="5" rx="2.5" fill={n.accent} />
              <text x={n.x + 12} y={n.y + 26} className="svg-label" fontSize="11.5" fontWeight="700">
                {n.title}
              </text>
              <text x={n.x + 12} y={n.y + 44} className="svg-sub" fontSize="10.2">
                {n.sub}
              </text>
              <text x={n.x + 12} y={n.y + 62} fill={n.accent} fontSize="9.6" fontFamily="JetBrains Mono, monospace" fontWeight="700">
                {n.badge}
              </text>
            </g>
          ))}
        </svg>
      </div>
    </div>
  );
}

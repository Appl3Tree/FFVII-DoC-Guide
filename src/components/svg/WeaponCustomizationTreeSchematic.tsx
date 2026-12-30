export function WeaponCustomizationTreeSchematic() {
  return (
    <div className="doc-card overflow-hidden rounded-2xl p-4">
      <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-widest text-[var(--accent-crimson)]">
            Verified Gunsmith Branching &amp; Ultima Weapon Schematic
          </p>
          <h3 className="font-display text-base font-bold text-[var(--ink-primary)]">
            Cerberus · Griffon (No Tier III!) · Hydra · Model Gun → Ultima Weapon (250k Gil)
          </h3>
        </div>
        <span className="rounded-full border border-[var(--border-subtle)] bg-[var(--surface-elevated)] px-2.5 py-0.5 font-mono text-[11px] text-[var(--ink-secondary)]">
          All Stats Cap at 500 · Carries Into Ex-Hard NG+
        </span>
      </div>

      <div className="overflow-x-auto pb-1">
        <svg
          viewBox="0 0 960 286"
          className="h-auto min-w-[680px] w-full"
          role="img"
          aria-label="Dirge of Cerberus weapon upgrade tree showing Cerberus, Griffon, Hydra P/S/M branches, Ch. 3 Model Gun to Ultima Weapon 250,000 Gil chain, and Ch. 12 Death Penalty"
        >
          {[
            { y: 18, base: 'Cerberus I → II → III', sub: 'Handgun (3-shot burst · 8k Gil)', branches: 'P: Powered (POW 205) · S: Zero (WT 120) · M: Quantum (84 Mag)', col: 'var(--accent-crimson)' },
            { y: 82, base: 'Griffon I → II (NO TIER III!)', sub: 'Machine Gun (Full-auto · 3k Gil)', branches: 'P: Dueling (POW 75) · S: Sonic (SPD 200) · M: Starry (99 Mag)', col: 'var(--accent-mako)' },
            { y: 146, base: 'Hydra I → II → III (Ch. 3)', sub: 'Rifle (High range · 8k Gil)', branches: 'P: Gigant (Max POW) · S: Feather (Light) · M: Velvet (Balanced)', col: 'var(--accent-proto)' },
            { y: 210, base: 'Model Gun (Ch. 3) → Ultima Weapon', sub: 'Unlocks Ch. 8-2 (Ch. 1 in Ex-Hard)', branches: 'Silver (15k) → Gold (35k) → Ultima (200k) · WT 30 · POW 200 · 99 Mag', col: 'var(--accent-brass)' },
          ].map((row, idx) => (
            <g key={idx}>
              <rect x="18" y={row.y} width="290" height="54" rx="10" className="svg-node-bg" strokeWidth="1.4" />
              <rect x="18" y={row.y} width="5" height="54" rx="2.5" fill={row.col} />
              <text x="32" y={row.y + 22} className="svg-label" fontSize="11.5" fontWeight="700">
                {row.base}
              </text>
              <text x="32" y={row.y + 40} className="svg-sub" fontSize="10.2">
                {row.sub}
              </text>
              <path d={`M 308 ${row.y + 27} L 344 ${row.y + 27}`} className="svg-crimson-stroke" strokeWidth="1.8" />
              <rect x="348" y={row.y} width="594" height="54" rx="10" className="svg-node-bg" strokeWidth="1.4" />
              <rect x="348" y={row.y} width="5" height="54" rx="2.5" fill={row.col} />
              <text x="364" y={row.y + 23} fill={row.col} fontSize="11" fontFamily="JetBrains Mono, monospace" fontWeight="700">
                {row.branches}
              </text>
              <text x="364" y={row.y + 42} className="svg-sub" fontSize="10.2">
                {idx === 3
                  ? 'Best Gil Farm: Ch. 10 Stage Mission 3 (Gold Moogle Doll 35k → ~80k Gil/run). Death Penalty = Ch. 12 only.'
                  : 'Pair with Master N / Gale S / Nova L Barrel + Auto-Reloader (24k) or Manasoul (98k) + Materia Floater γ (Lv. 3).'}
              </text>
            </g>
          ))}
        </svg>
      </div>
    </div>
  );
}

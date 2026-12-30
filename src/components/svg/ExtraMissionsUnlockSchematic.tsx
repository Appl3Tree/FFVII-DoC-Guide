export function ExtraMissionsUnlockSchematic() {
  return (
    <div className="doc-card overflow-hidden rounded-2xl p-4">
      <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-widest text-[var(--accent-crimson)]">
            Verified 46 Extra Missions &amp; 4-Color Capsule Rules (NA / PAL / JP Int&apos;l)
          </p>
          <h3 className="font-display text-base font-bold text-[var(--ink-primary)]">
            5 Secret White-Capsule Unlocks &amp; Gallery Capsule Destruction Methods
          </h3>
        </div>
        <span className="rounded-full border border-[var(--border-subtle)] bg-[var(--surface-elevated)] px-2.5 py-0.5 font-mono text-[11px] text-[var(--ink-secondary)]">
          Unlocks After 1 Story Clear · Uses Latest Clear Loadout
        </span>
      </div>

      <div className="overflow-x-auto pb-1">
        <svg
          viewBox="0 0 960 226"
          className="h-auto min-w-[680px] w-full"
          role="img"
          aria-label="Extra Missions 4-Color Capsule destruction rules and 5 Secret White Capsule unlocks"
        >
          {/* Left: 4 Capsule Colors */}
          <rect x="18" y="16" width="440" height="194" rx="12" className="svg-node-bg" strokeWidth="1.4" />
          <rect x="18" y="16" width="440" height="5" rx="2.5" fill="var(--accent-crimson)" />
          <text x="34" y="44" className="svg-title" fontSize="12.5">
            EXTRA MISSION CAPSULE COLORS (HOW TO BREAK)
          </text>
          <text x="34" y="74" fill="var(--accent-crimson)" fontSize="11" fontFamily="JetBrains Mono, monospace" fontWeight="700">
            ● RED CAPSULE → Break with MELEE → Art Gallery
          </text>
          <text x="34" y="106" fill="var(--accent-brass)" fontSize="11" fontFamily="JetBrains Mono, monospace" fontWeight="700">
            ● YELLOW CAPSULE → Break with BULLETS → Character Viewer
          </text>
          <text x="34" y="138" fill="var(--accent-proto)" fontSize="11" fontFamily="JetBrains Mono, monospace" fontWeight="700">
            ● GREEN CAPSULE → Break with MAGIC → Sound Gallery
          </text>
          <text x="34" y="170" fill="var(--accent-mako)" fontSize="11" fontFamily="JetBrains Mono, monospace" fontWeight="700">
            ● WHITE CAPSULE → Explosive Barrel/Mine → Secret Mission!
          </text>
          <text x="34" y="196" className="svg-sub" fontSize="10.2">
            Main Story Capsules (82 total across Ch. 1–12) unlock Event Viewer scenes.
          </text>

          {/* Right: 5 Secret White-Capsule Unlocks */}
          <rect x="480" y="16" width="462" height="194" rx="12" className="svg-node-bg" strokeWidth="1.4" />
          <rect x="480" y="16" width="462" height="5" rx="2.5" fill="var(--accent-brass)" />
          <text x="496" y="44" className="svg-title" fontSize="12.5">
            ALL 5 WHITE-CAPSULE SECRET MISSIONS (41 + 5 = 46)
          </text>
          <text x="496" y="74" className="svg-label" fontSize="11" fontWeight="600">
            1. M5 (Deep Labyrinth) → #6 Boxemon (3 Cactuars in boxes)
          </text>
          <text x="496" y="102" className="svg-label" fontSize="11" fontWeight="600">
            2. M18 (Badlands) → #19 Chamber of Ghosts (Red soldier)
          </text>
          <text x="496" y="130" className="svg-label" fontSize="11" fontWeight="600">
            3. M24 (Contra Kalm) → #25 Missilebreaker Deathmatch (3× Dragonfly)
          </text>
          <text x="496" y="158" className="svg-label" fontSize="11" fontWeight="600">
            4. M37 (Gatling Shower) → #38 Go with the Flow (30 foes / 5m)
          </text>
          <text x="496" y="186" className="svg-label" fontSize="11" fontWeight="600">
            5. M45 (Stronghold Impervious) → #46 An Invitation to Illusion (2m)
          </text>
        </svg>
      </div>
    </div>
  );
}

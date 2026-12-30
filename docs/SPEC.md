# Dirge of Cerberus: Final Fantasy VII (`FFVII-DoC-Guide`) — Bespoke Specification

## 1. Visual Identity & Atmosphere
- **Dark Theme (`dark`, default):** *Cerberus Blood-Velvet & Deepground Reactor Obsidian* — `#09070a` canvas, `#141016` cards, Vincent cloak crimson `#fb7185`, Cerberus brass `#fbbf24`, Protomateria emerald `#34d399`, Mako cyan `#38bdf8`.
- **Light Theme (`light`):** *Kalm Courtyard Daylight & WRO Tactical Dossier* — `#f5f2f4` canvas, `#ffffff` cards, Valentine crimson `#9f1239`, gunmetal brass `#92400e`, WRO emerald `#047857`, steel `#0c6980` (all >= 5.0:1 WCAG AA).
- **Typography:** Self-hosted `@fontsource/cinzel`, `@fontsource/inter`, `@fontsource/jetbrains-mono`.
- **3 Bespoke Inline SVGs (100% Spoiler-Safe & Mobile Pan-Enabled):**
  1. `ChaptersAndSecretEndingSchematic` — Interactive 12-Chapter progression highlighting Model Gun (Ch. 3), Cait Sith Stealth (Ch. 5), Shera 1/10th Ammo Hub (Ch. 7), G-Reports #01–#03 (Ch. 8-2, 10, 11), and Ch. 12 Capsule #82 + Secret Ending.
  2. `WeaponCustomizationTreeSchematic` — Verified Cerberus / Griffon (no Tier III!) / Hydra P/S/M branches + Ch. 3 Model Gun → Ultima Weapon (250,000 Gil) + Ch. 12 Death Penalty (500 all stats).
  3. `ExtraMissionsUnlockSchematic` — Verified 46 Extra Missions & 4-Color Capsule reward matrix (Red melee → Art, Yellow bullets → Characters, Green magic → Sound, White barrel/mine → 5 Secret Missions).

## 2. Security, Sync & Performance Contract
- 1:1 `firestore.rules` ↔ `saveCloudState()` (`/users/{uid}/guides/ff7-doc`), `firebase@^13.5.1` dynamically imported (**0 B cold-load**), Vite `config.env` pinned strict CSP (`style-src 'self'`, `font-src 'self'`, `object-src 'none'`), `authSeqRef` transition guard, one-shot `focusRequest` deep-linking, ARIA 1.2 combobox with spoiler-safe search filtering, password-manager-safe `shellRef.inert` + tablet rotation & `Escape` close.

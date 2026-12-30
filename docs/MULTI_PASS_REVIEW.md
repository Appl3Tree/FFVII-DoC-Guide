# Multi-Pass Review & Remediation Log — Dirge of Cerberus: Final Fantasy VII (`FFVII-DoC-Guide`)

Independent 6-persona review conducted via `Ff7DocReviewer` (`reviewer` — Passes 1, 2, 3, 5, 6) and `Ff7DocSecurityReviewer` (`security-reviewer` — Pass 4). Every Critical, High, Medium, and actionable Low finding has been remediated and re-verified.

## Summary Verdict

| Pass | Role | Critical | High | Medium | Low | Status |
| --- | --- | --- | --- | --- | --- | --- |
| Pass 1 | Senior Full-Stack Developer | 0 | 1 | 2 | 1 | All Fixed & Re-Verified |
| Pass 2 | Principal UI/UX Designer | 0 | 0 | 2 | 0 | All Fixed & Re-Verified |
| Pass 3 | Veteran FF 100% Completionist & Fact-Checker | 0 | 2 | 1 | 0 | All Fixed & Re-Verified |
| Pass 4 | Application Security Engineer (`security-reviewer`) | 0 | 1 | 4 | 4 | All High/Med + Low-1..3 Fixed & Re-Verified |
| Pass 5 | Performance Engineer | 0 | 0 | 0 | 1 | All Fixed & Re-Verified |
| Pass 6 | QA & Accessibility Engineer | 0 | 0 | 2 | 1 | All Fixed & Re-Verified |

---

## Detailed Findings & Remediations

### Pass 1 & Pass 3 (Wiring, Factuality & Spoiler Safety)
1. **[HIGH — Fixed]** Duplicate walkthrough pickup IDs (`pk-ch08-2-grep01`, `pk-ch10-grep02`, `pk-ch11-grep03`, `pk-ch05-omega-1-4`, etc.) vs canonical `grep-01..03` / `omega-01..08` left Hub Secret Ending gates at `PENDING` and double-counted progress.
   - **Fix:** Unified `walkthroughData.ts` pickups to canonical `grep-01..03` and `omega-01..08` IDs and deduplicated in `trackables.ts` (116 canonical UI-verified trackables). Verified live in Chromium (`Ending Gates: 1/4` immediately upon checking `#grep-01` in Walkthrough).
2. **[HIGH — Fixed]** Memory Capsule #82 (`"G"`) was attributed to Ch. 12 Part 2 (`Inside Omega Core`) instead of Ch. 12 Part 1 (`Sky Over Midgar`, coord `L-14` southeast under Omega's wing while Rifle Scope is equipped).
   - **Fix:** Moved `pk-ch12-1-capsule-82` into `wt-ch12-1-crystal-feelers` (`capsuleCount: 2`, `J-11` + `L-14`) and set `wt-ch12-2-omega-finale` `capsuleCount: 0`. Total remains exact `82/82`.
3. **[HIGH — Fixed]** Spoiler leaks under `spoilerSafe=true` for `Weiss Slash`, `Weiss Empowered` (Ch. 11 & Extra Mission `#43`), `Omega Cocoon`, Extra Missions search filtering, and sticky `SpoilerText` state.
   - **Fix:** Added `spoilerAlias` on `boss-weiss-empowered`, `boss-omega-cocoon`, and `wt-ch11-lower-reactor`; wrapped `keyAttacks` in `<SpoilerText>`; redacted `em-43` and `searchIndex.ts` `inlineEnemies`; filtered `ExtraMissionsView` through `resolveSpoilerString(..., spoilerSafe)`; reset `SpoilerText` local reveal state on `spoilerSafe`/`text` change; added 5-term spoiler-leak regression checks to `scripts/audit-search.mjs`.
4. **[MEDIUM — Fixed]** Four `CommandPalette` target IDs (`extra-capsule-color-0..3`, `limit-break-info`, `ex-hard-carryover-0..5`, `ra-summary`) lacked DOM IDs or sub-tab switching.
   - **Fix:** Added exact DOM `id` attributes and sub-tab switches in `CollectiblesView.tsx`, `WeaponsView.tsx`, `ExtraMissionsView.tsx`, and `AchievementsView.tsx`.
5. **[MEDIUM — Fixed]** `weaponsData.ts` & `encyclopediaData.ts` stated `Materia Floater` was the "ONLY" way to cast Lv.2/Lv.3 spells, overlooking Option-slot `Materia Booster` (`+1` base / `+2` gamma) stacking.
   - **Fix:** Updated `gp-materia-booster`, `gp-materia-floater`, `LIMIT_BREAK_INFO.summary`, and `jukebox-pendants-rails` to document exact Rail Mount + Option stacking up to Lv.3.
6. **[MEDIUM — Fixed]** Multi-chapter nodes in `ChaptersAndSecretEndingSchematic` filtered Walkthrough to a single chapter, hiding paired chapters & G-Report #03.
   - **Fix:** Wired schematic nodes via `onSelectStop` to scroll cleanly to each section's opening stop while keeping all chapters visible.
7. **[LOW — Fixed]** Topbar sync button displayed static `'Synced'` regardless of `syncStatus`, and `guideMeta.ts` listed `19 Story Bosses` instead of `21`.
   - **Fix:** Wired live `Syncing…` / `Sync Error` / `Conflict` / `Synced` topbar state and updated `guideMeta.ts`.

### Pass 4 (Security — `security-reviewer`)
1. **[HIGH-1 — Fixed]** Initial `fetchCloudState` window left `syncBlockedRef.current = false` and `scheduleCloudPush` timeout did not re-check `syncBlockedRef.current`, risking cloud overwrite during initial sign-in/conflict detection.
   - **Fix:** Set `syncBlockedRef.current = true` immediately upon non-null auth entry in `useGuideProgress.ts`, clear pending timer on conflict, guard timeout callback with `syncBlockedRef.current`, and clear `syncBlockedRef.current = false` on resolved non-conflict branches.
2. **[MED-1 — Fixed]** `resolveConflict` lacked `authSeqRef` race guard around `await saveCloudState`.
   - **Fix:** Captured `resolveSeq = authSeqRef.current` before awaiting `saveCloudState` and returned early on auth transition.
3. **[MED-2 — Fixed]** `NotesView` debounce timer was not cancelled on external `state.notes` updates.
   - **Fix:** Cleared `timerRef.current` and synced `draftRef.current` inside the `[state.notes]` effect.
4. **[MED-3 — Fixed]** `parseBackupJson` schema gaps (non-string/nested `guideSlug`, wrong-typed `checked`/`preferences`/`notes`/`schemaVersion`, unsanitized slug in error text).
   - **Fix:** Enforced strict `GUIDE_SLUG` match at both top-level and `parsed.state`, rejected non-object `state`/`checked`/`preferences`, non-string `notes`, and non-`2` `schemaVersion`, and sanitized error slug strings. Added unit tests in `tests/storage.test.ts`.
5. **[MED-4 — Fixed]** Notes UTF-8 ceiling was `20000` bytes instead of `<= 16384`.
   - **Fix:** Aligned both `firestore.rules` (`data.notes.toUtf8().size() <= 16384`) and `src/lib/storage.ts` (`MAX_NOTES_LENGTH = 16_384`, `MAX_NOTES_UTF8_BYTES = 16_384`).
6. **[LOW-1..3 — Fixed]** Cleared `email` and guarded async handlers with `openSeqRef` in `AuthSyncModal.tsx`; stripped trailing unpaired UTF-16 high surrogates in `sanitizeCompanionText` (with unit test); hardened `vite.config.ts` to throw on malformed `VITE_FIREBASE_AUTH_DOMAIN` and narrowed `img-src` to `'self' data:`.

### Pass 2, Pass 5 & Pass 6 (Visual Polish, Performance & Accessibility)
1. **[MEDIUM — Fixed]** `opacity-70` in `SpoilerText` `[reveal]` and `opacity-85` on completed `WalkthroughView` stops reduced small text below 4.5:1 WCAG AA contrast.
   - **Fix:** Removed `opacity-70` and replaced `opacity-85` with a full-opacity `border-[var(--accent-proto)]` completed state.
2. **[MEDIUM — Fixed]** `<button>` (`SpoilerText`) nested inside `<label>` checkbox cards across 4 views + unnamed `role="listbox"` in `CommandPalette`.
   - **Fix:** Converted cards in `WalkthroughView`, `CollectiblesView`, `ExtraMissionsView`, and `AchievementsView` to `<div>` containers with sibling `<label htmlFor>` + `<SpoilerText>`, and added `aria-label="Search results"` to `#cmd-palette-listbox`.
3. **[LOW — Fixed]** Eliminated extra `CommandPalette` render `useEffect`, memoized `App.tsx` modal handlers, stopped `SpoilerText` event propagation, guarded `AuthSyncModal` Escape with `!e.defaultPrevented`, added `name="email"`/`name="password"` inputs, switched `SyncConflictModal` to `role="alertdialog"`, prevented `Ctrl+K` focus-restore drop while another modal is open, and flushed `draftRef.current` in `NotesView` JSON export.

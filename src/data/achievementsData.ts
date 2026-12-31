import type { UnlockableMilestoneEntry } from '../types/guide';

export const UNLOCKABLE_MILESTONES: UnlockableMilestoneEntry[] = [
  {
    id: 'ms-clear-story',
    title: 'Clear Main Story (Chapters 1-12)',
    category: 'Ending & Modes',
    requirement: 'Defeat [[SPOILER:Ch. 12 Final Boss|Omega Weiss]] on any difficulty and save your Clear File.',
    tip: 'Automatically unlocks Event Viewer in all editions, plus Ex-Hard Mode and all 46 Extra Missions in NA/PAL/JP International.',
  },
  {
    id: 'ms-secret-ending',
    title: 'Unlock Secret Ending & Capsule #82 ("G")',
    category: 'Ending & Modes',
    requirement:
      'Collect all 3 G-Reports (#01 Taboo in Ch. 8-2, #02 A Single Record in Ch. 10 N-10, #03 Below Midgar in Ch. 11 C-6) in a single playthrough and clear Chapter 12.',
    tip: 'Plays the post-credits cutscene featuring [[SPOILER:the Secret Ending figure|Genesis Rhapsodos]] and unlocks Memory Capsule #82 on subsequent Ch. 12 replays.',
  },
  {
    id: 'ms-ex-hard-clear',
    title: 'Clear Ex-Hard Mode (NG+)',
    category: 'Ending & Modes',
    requirement: 'Complete all 12 chapters on Ex-Hard Mode (unlocked after clearing Normal or Hard once).',
    tip: 'Carry over Ultima Weapon + Master N/Nova L Barrel + Auto Reloader + Manasoul/Thundaga secondary gun; remember Level resets to 1 and menu timers never pause.',
    editionOnly: 'na-pal-intl',
  },
  {
    id: 'ms-event-viewer-82',
    title: 'Event Viewer 100% — All 82 Memory Capsules',
    category: 'Galleries',
    requirement: 'Shoot all 82 Main Story Memory Capsules across Chapters 1-12 (Ch. 7 has 0; #82 requires a prior 3 G-Report clear).',
    tip: 'Memory Capsules persist in a shared cross-playthrough database; zoom with a Rifle Scope in Ch. 12 to snipe #81 and #82.',
  },
  {
    id: 'ms-art-gallery',
    title: 'Art Gallery 100% — Red Extra Mission Capsules',
    category: 'Galleries',
    requirement: 'Destroy hidden Red Memory Capsules inside Extra Missions using Melee attacks.',
    tip: 'Red Capsules ONLY shatter from Square melee strikes — gunfire and magic bounce off them.',
    editionOnly: 'na-pal-intl',
  },
  {
    id: 'ms-character-viewer',
    title: 'Character Viewer 100% — Yellow Extra Mission Capsules',
    category: 'Galleries',
    requirement: 'Destroy hidden Yellow Memory Capsules inside Extra Missions using Bullets.',
    tip: 'Equip Sniper Scope on a secondary Rifle if an Extra Mission places a Yellow Capsule high on a distant ledge.',
    editionOnly: 'na-pal-intl',
  },
  {
    id: 'ms-sound-gallery',
    title: 'Sound Gallery 100% — Green Extra Mission Capsules',
    category: 'Galleries',
    requirement: 'Destroy hidden Green Memory Capsules inside Extra Missions using Magic (Fire, Blizzard, or Thunder Materia).',
    tip: 'Keep Fire or Blizzard Materia on one of your 3 carried weapons so long-range Green Capsules are always reachable.',
    editionOnly: 'na-pal-intl',
  },
  {
    id: 'ms-omega-reports-all',
    title: 'Collect All 8 Omega Reports',
    category: 'Galleries',
    requirement: 'Locate Omega Reports #1-#4 (Ch. 5), #5 (Ch. 8-1 Trainyard), #6 (Ch. 10), and #7-#8 (Ch. 12-1).',
    tip: 'Optional lore archive documenting Omega and [[SPOILER:Vincent\'s awakened final form|Chaos]] — does not block any ending, but completes your in-game dossier.',
  },
  {
    id: 'ms-ultima-weapon',
    title: 'Forge the Ultima Weapon (250,000 Gil)',
    category: 'Weapons',
    requirement:
      'Pick up the Model Gun in Ch. 3 (Silent Edge) after Protect the Boy! and upgrade it through Silver (15k) -> Gold (35k) -> Ultima Weapon (200k).',
    tip: 'Farm Ch. 10 Stage Mission 3 (Defeat 100 enemies!) for the 35,000 Gil Gold Moogle Doll (~80k Gil per 15-20m run); upgrades unlock in Ch. 8-2 (Ch. 1 in Ex-Hard).',
  },
  {
    id: 'ms-adjuster-trio',
    title: 'Collect S, M & L Adjuster Pendants',
    category: 'Weapons',
    requirement: 'Shoot down floating Red Saucers during the Ch. 8-1 Train Graveyard DG Commander encounter to loot all three Adjuster Pendants.',
    tip: 'L Adjuster also drops from one of the 4 DG Soldiers in the Ch. 6 Black Widow II boss room; upgrade each to gamma for 15,000 Gil.',
  },
  {
    id: 'ms-manasoul',
    title: 'Forge the Manasoul Option (Passive MP Regen)',
    category: 'Weapons',
    requirement: 'Acquire the Manaheart Option (Ch. 6 Ex-Hard Dual Horn drop) and upgrade Manaheart -> Manamind (36,000 Gil) -> Manasoul (98,000 Gil).',
    tip: 'Pair Manasoul with Materia Floater gamma and Thunder Materia to fuel infinite Thundaga casts against shielded DG Elites and Extra Mission bosses.',
    editionOnly: 'na-pal-intl',
  },
  {
    id: 'ms-all-46-extra-missions',
    title: 'Clear All 46 Extra Missions (Incl. 5 Secrets)',
    category: 'Mastery',
    requirement:
      'Unlock all 5 White Capsule Secret Missions (M5->#6, M18->#19, M24->#25, M37->#38, M45->#46) and clear every mission through #46 An Invitation to Illusion.',
    tip: 'Remember Extra Missions pull weapon frames and parts from your most recent completed Clear Save — forge Ultima Weapon and Manasoul before attempting #25, #42, #44, and #45.',
    editionOnly: 'na-pal-intl',
  },
  {
    id: 'ms-all-12-s-rank',
    title: 'S-Rank All 12 Story Chapters',
    category: 'Mastery',
    requirement: 'Achieve S-Rank evaluation across all 10 performance categories on Chapters 1 through 12.',
    tip: 'Shoot crates/barrels to extend Kill Chains, spam spells near full Mako Points for Magic Cast >8 and Mako >90%, and keep KOs strictly at 0.',
  },
  {
    id: 'ms-ra-base-set',
    title: 'RetroAchievements Base Set #2713 Mastery',
    category: 'RetroAchievements',
    requirement: 'Earn all 173 achievements (1,032 points / 12,234 RetroPoints) in the PS2 NA/PAL Base Set authored by SnowPin.',
    tip: 'On PCSX2, perform final weapon max-level upgrades at an in-chapter Jukebox terminal rather than the post-chapter screen to avoid trigger quirks.',
    editionOnly: 'na-pal-intl',
  },
  {
    id: 'ms-ra-ex-hard-bosses',
    title: 'Ex-Hard Boss Challenge Suite (e.g., Flames of Kalm EX)',
    category: 'RetroAchievements',
    requirement: 'Defeat story bosses on Ex-Hard Mode for dedicated [ExHard] mastery achievements such as The Flames of Kalm EX.',
    tip: 'If a continuous-playthrough progression boss achievement ever fails to pop on emulator, replay the chapter cleanly via Mission Select.',
    editionOnly: 'na-pal-intl',
  },
  {
    id: 'ms-ra-lv1-hard-s-rank',
    title: 'RetroAchievements Subset #8289 — Lv1 Hard S Rank',
    category: 'RetroAchievements',
    requirement: 'Earn all 11 bonus subset achievements (275 points / 26,274 RetroPoints) by S-Ranking chapters at Level 1 on Hard Mode.',
    tip: 'Includes chapter mastery feats like Master of Kalm (25 pts) and Master of the Wastelands (25 pts) — convert all EXP to Gil at chapter end so Vincent remains Level 1!',
    editionOnly: 'na-pal-intl',
  },
];

export const RETROACHIEVEMENTS_SUMMARY: {
  baseSet: string;
  subsetSet: string;
  communityQuirkNote: string;
  baseSetId: number;
  baseAchievements: number;
  basePoints: number;
  baseRetroPoints: number;
  baseRatio: string;
  baseUrl: string;
  subsetId: number;
  subsetName: string;
  subsetAchievements: number;
  subsetPoints: number;
  subsetRetroPoints: number;
  subsetRatio: string;
  subsetUrl: string;
  author: string;
  pcsx2Tip: string;
  sampleAchievements: { name: string; points: number; set: 'Base' | 'Subset'; note: string }[];
} = {
  baseSet:
    'PS2 Base Set #2713 (SnowPin): 173 Achievements / 1,032 points (12,234 RetroPoints, x11.85 ratio).',
  subsetSet:
    'Bonus Subset #8289 — Lv1 Hard S Rank (SnowPin): 11 Achievements / 275 points (26,274 RetroPoints, x95.54 ratio).',
  communityQuirkNote:
    'PCSX2 Unlock Quirk: Finalize max-level weapon upgrades at an IN-CHAPTER Jukebox terminal (not the post-chapter screen) so weapon mastery achievements pop cleanly; use Mission Select if a continuous-run boss achievement ever skips.',
  baseSetId: 2713,
  baseAchievements: 173,
  basePoints: 1032,
  baseRetroPoints: 12234,
  baseRatio: 'x11.85',
  baseUrl: 'https://retroachievements.org/game/2713',
  subsetId: 8289,
  subsetName: 'Lv1 Hard S Rank',
  subsetAchievements: 11,
  subsetPoints: 275,
  subsetRetroPoints: 26274,
  subsetRatio: 'x95.54',
  subsetUrl: 'https://retroachievements.org/game/2713?set=8289',
  author: 'SnowPin',
  pcsx2Tip:
    'PCSX2 Unlock Quirk: Some players report max-level weapon upgrade achievements not popping at the post-chapter menu — finalize max-tier upgrades at an IN-CHAPTER Jukebox terminal instead! If a boss progression achievement misses on a continuous run, Mission Select triggers it cleanly.',
  sampleAchievements: [
    {
      name: 'The Flames of Kalm',
      points: 5,
      set: 'Base',
      note: 'Defeat Dragonfly in Chapter 1.',
    },
    {
      name: 'The Flames of Kalm EX',
      points: 5,
      set: 'Base',
      note: 'Defeat Dragonfly on [ExHard] (37 RetroPoints; ~2.99% unlock rate).',
    },
    {
      name: 'Cemetery of Steel',
      points: 5,
      set: 'Base',
      note: 'Defeat the Deepground Commander in Chapter 8 Part 1.',
    },
    {
      name: 'M Adjuster',
      points: 1,
      set: 'Base',
      note: 'Shoot down floating Red Saucers in the Ch. 8-1 Train Graveyard DG Commander fight (drops S, M & L Adjusters).',
    },
    {
      name: 'Master of Kalm',
      points: 25,
      set: 'Subset',
      note: 'Lv1 Hard S Rank Subset (#8289): Achieve all S-Ranks in Chapter 1 at Level 1 on Hard Mode.',
    },
    {
      name: 'Master of the Wastelands',
      points: 25,
      set: 'Subset',
      note: 'Lv1 Hard S Rank Subset (#8289): Achieve all S-Ranks in Chapter 2 at Level 1 on Hard Mode.',
    },
  ],
};

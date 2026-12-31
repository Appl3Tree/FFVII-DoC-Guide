import type { UnlockableMilestoneEntry } from '../types/guide';

export const UNLOCKABLE_MILESTONES: UnlockableMilestoneEntry[] = [
  {
    id: 'ms-clear-story',
    title: 'Clear the Main Story (Chapters 1–12)',
    category: 'Ending & Modes',
    requirement: 'Defeat [[SPOILER:Ch. 12 Final Boss|Omega Weiss]] on any difficulty and save your Clear File.',
    tip: 'This unlocks the Event Viewer. In NA, PAL, and JP International, a Normal or Hard clear also opens Ex-Hard Mode and the first Extra Mission.',
  },
  {
    id: 'ms-secret-ending',
    title: 'Unlock the Secret Ending & Capsule #82 ("G")',
    category: 'Ending & Modes',
    requirement:
      'Collect all 3 G-Reports (#01 Taboo in Ch. 8-2, #02 A Single Record in Ch. 10 at N-10, and #03 Below Midgar in Ch. 11 at C-6) in one playthrough and beat Chapter 12.',
    tip: 'After the credits, you get the bonus cutscene featuring [[SPOILER:the Secret Ending figure|Genesis Rhapsodos]], and Memory Capsule #82 will appear when you replay Chapter 12.',
  },
  {
    id: 'ms-ex-hard-clear',
    title: 'Clear Ex-Hard Mode (New Game+)',
    category: 'Ending & Modes',
    requirement: 'Complete all 12 chapters on Ex-Hard Mode, which unlocks after beating Normal or Hard once.',
    tip: 'Carry over the Ultima Weapon with a Master N or Nova L Barrel and Auto Reloader, plus a secondary gun with Manasoul and Thundaga. Remember that Vincent resets to Level 1 and the menu never pauses the timer.',
    editionOnly: 'na-pal-intl',
  },
  {
    id: 'ms-event-viewer-82',
    title: 'Event Viewer 100% — All 82 Memory Capsules',
    category: 'Galleries',
    requirement: 'Shoot all 82 Main Story Memory Capsules across Chapters 1–12 (Chapter 7 has 0, and Capsule #82 needs a prior 3 G-Report clear).',
    tip: 'Your save tracks Memory Capsules across every playthrough, so once you shoot one, you never lose it. Keep a Sniper Scope on one gun in Chapter 12 to hit Capsules #81 and #82.',
  },
  {
    id: 'ms-art-gallery',
    title: 'Art Gallery 100% — Red Extra Mission Capsules',
    category: 'Galleries',
    requirement: 'Break hidden Red Memory Capsules inside Extra Missions using melee attacks.',
    tip: 'Use a melee attack. Bullets and magic bounce off red capsules.',
    editionOnly: 'na-pal-intl',
  },
  {
    id: 'ms-character-viewer',
    title: 'Character Viewer 100% — Yellow Extra Mission Capsules',
    category: 'Galleries',
    requirement: 'Break hidden Yellow Memory Capsules inside Extra Missions using bullets.',
    tip: 'Keep a Sniper Scope on a Rifle slot in case an Extra Mission hides a Yellow Capsule high on a distant ledge.',
    editionOnly: 'na-pal-intl',
  },
  {
    id: 'ms-sound-gallery',
    title: 'Sound Gallery 100% — Green Extra Mission Capsules',
    category: 'Galleries',
    requirement: 'Break hidden Green Memory Capsules inside Extra Missions using magic (Fire, Blizzard, or Thunder Materia).',
    tip: 'Keep Fire or Blizzard Materia equipped on one of your three guns so you can always hit distant Green Capsules.',
    editionOnly: 'na-pal-intl',
  },
  {
    id: 'ms-omega-reports-all',
    title: 'Collect All 8 Omega Reports',
    category: 'Galleries',
    requirement: 'Find Omega Reports #1–#4 in Chapter 5, #5 in Chapter 8-1 (Trainyard), #6 in Chapter 10, and #7–#8 in Chapter 12-1.',
    tip: 'These are optional story files about Omega and [[SPOILER:Vincent\'s awakened final form|Chaos]]. They do not lock any ending, but they finish your in-game file collection.',
  },
  {
    id: 'ms-ultima-weapon',
    title: 'Forge the Ultima Weapon (250,000 Gil)',
    category: 'Weapons',
    requirement:
      'Pick up the Model Gun in Chapter 3 (Silent Edge) right after Protect the Boy!, then upgrade it through Silver (15,000 Gil), Gold (35,000 Gil), and Ultima Weapon (200,000 Gil).',
    tip: 'Replay Chapter 10’s Defeat 100 Enemies! for another Gold Moogle Doll, which sells for 35,000 Gil. On Ex-Hard, the doll and the other drops can bring your total to about 80,000 Gil in a 15–20 minute run. Upgrades open in Chapter 8, Part 2 on Normal or Hard, or Chapter 1 on Ex-Hard.',
  },
  {
    id: 'ms-adjuster-trio',
    title: 'Collect the S, M & L Adjuster Pendants',
    category: 'Weapons',
    requirement: 'Shoot down the floating Red Saucers during the Chapter 8-1 Train Graveyard DG Commander fight to collect all three Adjuster Pendants.',
    tip: 'An L Adjuster also drops from one of the 4 DG Soldiers during the Chapter 6 Black Widow II boss fight. Each pendant upgrades to gamma for 15,000 Gil.',
  },
  {
    id: 'ms-manasoul',
    title: 'Forge the Manasoul Option (Passive MP Recovery)',
    category: 'Weapons',
    requirement: 'Get the Manaheart Option from the Chapter 6 Ex-Hard Dual Horn, then upgrade Manaheart to Manamind (36,000 Gil) and Manasoul (98,000 Gil).',
    tip: 'Pair Manasoul with Materia Floater gamma and Thunder Materia for endless Thundaga casts against shielded DG Elites and tough Extra Mission bosses.',
    editionOnly: 'na-pal-intl',
  },
  {
    id: 'ms-all-46-extra-missions',
    title: 'Clear All 46 Extra Missions (Including 5 Secret Missions)',
    category: 'Mastery',
    requirement:
      'Unlock all 5 White Capsule secret missions (M5 → #6, M18 → #19, M24 → #25, M37 → #38, M45 → #46) and clear every mission through #46 An Invitation to Illusion.',
    tip: 'Extra Missions load your weapons and parts from your newest clear save, so forge the Ultima Weapon and Manasoul before taking on Missions #25, #42, #44, and #45.',
    editionOnly: 'na-pal-intl',
  },
  {
    id: 'ms-all-12-s-rank',
    title: 'Earn S in Every Category Across 13 Story Stages',
    category: 'Mastery',
    requirement: 'Earn an S in each of the ten scoring categories for every stage with a results screen. Chapter 7 has no score.',
    tip: 'Break crates and barrels between fights to keep Kill Chains going. Cast spare spells beside unused Mako Points, then touch the points to refill MP. Avoid Game Overs.',
  },
  {
    id: 'ms-ra-base-set',
    title: 'RetroAchievements Main Set Mastery',
    category: 'RetroAchievements',
    requirement: 'Earn all 173 achievements (1,032 points / 12,234 RetroPoints) in the PS2 NA/PAL RetroAchievements set.',
    tip: 'On PCSX2, buy your final max-level weapon upgrades at an in-chapter Jukebox instead of the post-chapter menu so the weapon mastery achievements unlock cleanly.',
    editionOnly: 'na-pal-intl',
  },
  {
    id: 'ms-ra-ex-hard-bosses',
    title: 'Ex-Hard Boss Challenges (RetroAchievements)',
    category: 'RetroAchievements',
    requirement: 'Defeat story bosses on Ex-Hard Mode for their dedicated mastery achievements, such as The Flames of Kalm EX.',
    tip: 'If a boss achievement ever fails to unlock during a continuous run on an emulator, replay that chapter directly from Mission Select.',
    editionOnly: 'na-pal-intl',
  },
  {
    id: 'ms-ra-lv1-hard-s-rank',
    title: 'RetroAchievements Bonus — Level 1 Hard S-Rank',
    category: 'RetroAchievements',
    requirement: 'Earn all 11 bonus challenge achievements (275 points / 26,274 RetroPoints) by earning S-Ranks on Hard Mode while staying at Level 1.',
    tip: 'This includes chapter feats like Master of Kalm (25 pts) and Master of the Wastelands (25 pts). Always convert all EXP to Gil at the end of every chapter so Vincent stays at Level 1.',
    editionOnly: 'na-pal-intl',
  },
];

export const RETROACHIEVEMENTS_SUMMARY: {
  baseAchievements: number;
  basePoints: number;
  baseRetroPoints: number;
  baseRatio: string;
  subsetName: string;
  subsetAchievements: number;
  subsetPoints: number;
  subsetRetroPoints: number;
  subsetRatio: string;
  pcsx2Tip: string;
  sampleAchievements: { name: string; points: number; set: 'Base' | 'Subset'; note: string }[];
} = {
  baseAchievements: 173,
  basePoints: 1032,
  baseRetroPoints: 12234,
  baseRatio: 'x11.85',
  subsetName: 'Level 1 Hard S-Rank',
  subsetAchievements: 11,
  subsetPoints: 275,
  subsetRetroPoints: 26274,
  subsetRatio: 'x95.54',
  pcsx2Tip:
    'PCSX2 Tip: Max-level weapon upgrade achievements can miss if purchased on the post-chapter results screen, so finalize them at an in-chapter Jukebox instead. If a boss achievement ever skips during a continuous run, Mission Select triggers it cleanly.',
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
      note: 'Defeat Dragonfly on Ex-Hard Mode (37 RetroPoints).',
    },
    {
      name: 'Cemetery of Steel',
      points: 5,
      set: 'Base',
      note: 'Defeat the Deepground Commander in Chapter 8, Part 1.',
    },
    {
      name: 'M Adjuster',
      points: 1,
      set: 'Base',
      note: 'Shoot down floating Red Saucers during the Ch. 8-1 Train Graveyard DG Commander fight (drops S, M, and L Adjusters).',
    },
    {
      name: 'Master of Kalm',
      points: 25,
      set: 'Subset',
      note: 'Level 1 Hard S-Rank bonus challenge: earn all S-Ranks in Chapter 1 at Level 1 on Hard Mode.',
    },
    {
      name: 'Master of the Wastelands',
      points: 25,
      set: 'Subset',
      note: 'Level 1 Hard S-Rank bonus challenge: earn all S-Ranks in Chapter 2 at Level 1 on Hard Mode.',
    },
  ],
};

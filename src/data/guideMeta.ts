import type { ChapterId, EditionMode, GuideMode, NavTabId, SyncStatus } from '../types/guide';

export const GUIDE_SLUG = 'ff7-doc';
export const GUIDE_TITLE = 'Dirge of Cerberus: Final Fantasy VII';
export const GUIDE_SUBTITLE = 'Crimson Codex';

export const STORAGE_KEY = 'ff7docGuide.state.v2';
export const THEME_STORAGE_KEY = 'ff7docGuide.theme';
export const COMPANION_STORAGE_KEY = 'ff-guides:companion:ff7-doc';

export const GUIDE_MODE_LABELS: Record<GuideMode, string> = {
  completionist: 'Full Checklist',
  story: 'Story & Secret Ending',
};

export const SYNC_STATUS_LABELS: Record<SyncStatus, string> = {
  'local-only': 'Saved on this device',
  idle: 'Not signed in',
  syncing: 'Syncing…',
  synced: 'Synced to your cloud account',
  conflict: 'Choose which progress to keep',
  error: 'Sync paused · Saved on this device',
};

export const CHAPTER_META: {
  id: ChapterId;
  order: number;
  label: string;
  shortLabel: string;
  location: string;
  capsules: number;
  highlight?: string;
}[] = [
  { id: 'ch1', order: 1, label: 'Ch. 1: Sea of Flames', shortLabel: 'Ch. 1', location: 'Kalm', capsules: 8 },
  { id: 'ch2', order: 2, label: 'Ch. 2: Showdown in the Wastes', shortLabel: 'Ch. 2', location: 'Wastelands', capsules: 3 },
  { id: 'ch3', order: 3, label: 'Ch. 3: Silent Edge', shortLabel: 'Ch. 3', location: 'Edge', capsules: 7, highlight: 'MODEL GUN PICKUP!' },
  { id: 'ch4', order: 4, label: 'Ch. 4: Headquarters Under Siege', shortLabel: 'Ch. 4', location: 'WRO HQ', capsules: 4 },
  { id: 'ch5', order: 5, label: 'Ch. 5: Manor of Despair', shortLabel: 'Ch. 5', location: 'Shinra Manor (Cait Sith)', capsules: 8 },
  { id: 'ch6', order: 6, label: 'Ch. 6: Deepground Strikes Back', shortLabel: 'Ch. 6', location: 'Mountain Pass & Causeway', capsules: 10 },
  { id: 'ch7', order: 7, label: 'Ch. 7: The Shera', shortLabel: 'Ch. 7', location: 'Shera Airship (1/10 Ammo)', capsules: 0 },
  { id: 'ch8', order: 8, label: 'Ch. 8: Midgar Assault', shortLabel: 'Ch. 8', location: 'Train Graveyard & Complex', capsules: 14, highlight: 'G-REPORT #01!' },
  { id: 'ch9', order: 9, label: 'Ch. 9: An Empire in Ruins', shortLabel: 'Ch. 9', location: 'Shinra Building Ruins', capsules: 5 },
  { id: 'ch10', order: 10, label: "Ch. 10: Shinra's Dark Secret", shortLabel: 'Ch. 10', location: 'Mako Reactor 0 / Ruins', capsules: 15, highlight: 'G-REPORT #02!' },
  { id: 'ch11', order: 11, label: 'Ch. 11: Beginnings', shortLabel: 'Ch. 11', location: 'Mako Reactor 0 (Lower)', capsules: 6, highlight: 'G-REPORT #03!' },
  { id: 'ch12', order: 12, label: 'Ch. 12: Omega and Chaos', shortLabel: 'Ch. 12', location: 'Midgar Sky & Finale', capsules: 2, highlight: 'CAPSULE #82 & SECRET ENDING' },
];

export const EDITION_META: Record<
  EditionMode,
  {
    label: string;
    shortLabel: string;
    platforms: string;
    extraContent: string;
    movementSummary: string;
    limitBreakRule: string;
  }
> = {
  'na-pal-intl': {
    label: 'NA / PAL / JP International',
    shortLabel: 'NA/PAL Int’l',
    platforms: 'PS2 (NA Aug 2006 · PAL Nov 2006 · JP Int’l Sep 2008)',
    extraContent: '46 Extra Missions (5 Secret White Capsules), Ex-Hard Mode & Galleries',
    movementSummary: '1.2× running speed, double-jump, dash, midair shooting, and 3-hit melee combos',
    limitBreakRule: 'Uses a single-use Limit Breaker item (sold for 12,000 Gil in Ex-Hard)',
  },
  'jp-2006': {
    label: 'JP Original (Jan 2006)',
    shortLabel: 'JP 2006',
    platforms: 'PS2 Japan Original (PlayOnline Era)',
    extraContent: 'PlayOnline Multiplayer (shut down Sep 29, 2006); no Extra Missions or Ex-Hard',
    movementSummary: 'Slower running, dodge roll, no double-jump, no mid-air attacks, plus Easy Mode',
    limitBreakRule: 'Drains your MP bar directly; Fire, Blizzard, and Thunder cost less MP',
  },
};

export const NAV_TABS: {
  id: NavTabId;
  label: string;
  shortLabel: string;
  description: string;
}[] = [
  { id: 'hub', label: 'Cerberus Hub', shortLabel: 'Hub', description: 'Overall progress, game version toggle, and Secret Ending checklist' },
  { id: 'walkthrough', label: 'Ch. 1–12 Walkthrough', shortLabel: 'Walkthrough', description: 'All 12 chapters step by step with boss strategies and nearby enemies' },
  { id: 'collectibles', label: 'G-Reports & Capsules', shortLabel: 'Collectibles', description: '3 G-Reports, 82 Memory Capsules, 8 Omega Reports, and S-Rank tables' },
  { id: 'weapons', label: 'Gunsmith & Ultima', shortLabel: 'Gunsmith', description: 'Weapon frames, barrels, parts, Ultima Weapon path, and Materia' },
  { id: 'extra-missions', label: '46 Extra Missions', shortLabel: 'Extra Missions', description: 'All 46 Extra Missions, 5 Secret White Capsules, and Ex-Hard New Game+' },
  { id: 'codex', label: 'Bestiary & Jukebox', shortLabel: 'Bestiary', description: 'All 21 story bosses, Deepground enemies, and Jukebox shop prices' },
  { id: 'achievements', label: 'Achievements & Unlocks', shortLabel: 'Achievements', description: 'In-game 100% unlockables and RetroAchievements checklists' },
  { id: 'notes', label: 'Cerberus Log', shortLabel: 'Log', description: 'Personal notes, backup files, and cloud account sync' },
];

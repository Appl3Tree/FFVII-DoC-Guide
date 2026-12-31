import type { ChapterId } from '../types/guide';
import { WALKTHROUGH_STOPS } from './walkthroughData';
import { G_REPORTS, OMEGA_REPORTS } from './collectiblesData';

export type TrackableCategory =
  | 'walkthrough'
  | 'g-report'
  | 'omega-report'
  | 'extra-mission'
  | 'milestone';

export interface TrackableItem {
  id: string;
  label: string;
  category: TrackableCategory;
  chapterId?: ChapterId;
  missable?: boolean;
  editionOnly?: 'na-pal-intl';
}

const WALKTHROUGH_TRACKABLES: TrackableItem[] = WALKTHROUGH_STOPS.flatMap((stop) => [
  {
    id: stop.id,
    label: stop.chapterLabel + ' — ' + (stop.spoilerTitle ?? stop.title),
    category: 'walkthrough' as const,
    chapterId: stop.chapterId,
    missable: Boolean(stop.cutoffWarning),
  },
  ...stop.pickups
    .filter((pickup) => pickup.category !== 'g-report' && pickup.category !== 'omega-report')
    .map((pickup) => ({
      id: pickup.id,
      label: pickup.name,
      category: 'walkthrough' as const,
      chapterId: stop.chapterId,
      missable: pickup.missable === true,
    })),
]);

const G_REPORT_TRACKABLES: TrackableItem[] = G_REPORTS.map((r) => ({
  id: r.id,
  label: 'G-Report #0' + r.number + ': ' + r.title + ' (' + r.coordinates + ')',
  category: 'g-report',
  chapterId: r.chapterId,
  missable: true,
}));

const OMEGA_CHAPTER_MAP: Record<string, ChapterId> = {
  'omega-01': 'ch5',
  'omega-02': 'ch5',
  'omega-03': 'ch5',
  'omega-04': 'ch5',
  'omega-05': 'ch8',
  'omega-06': 'ch10',
  'omega-07': 'ch12',
  'omega-08': 'ch12',
};

const OMEGA_REPORT_TRACKABLES: TrackableItem[] = OMEGA_REPORTS.map((r) => ({
  id: r.id,
  label: 'Omega Report #0' + r.number + ' (' + r.chapterLabel + ')',
  category: 'omega-report',
  chapterId: OMEGA_CHAPTER_MAP[r.id] ?? 'ch5',
}));

// Lazy-chunk isolated registries (ZERO static imports from weaponsData, extraMissionsData, achievementsData, encyclopediaData!)
const EXTRA_MISSION_TRACKABLES: TrackableItem[] = [
  { id: 'em-01', label: 'Extra Mission #01: Zephyr Heathlands', category: 'extra-mission', editionOnly: 'na-pal-intl' },
  { id: 'em-02', label: 'Extra Mission #02: Widow Missileer', category: 'extra-mission', editionOnly: 'na-pal-intl' },
  { id: 'em-03', label: 'Extra Mission #03: Wastelings', category: 'extra-mission', editionOnly: 'na-pal-intl' },
  { id: 'em-04', label: 'Extra Mission #04: Vincent the Mage', category: 'extra-mission', editionOnly: 'na-pal-intl' },
  { id: 'em-05', label: 'Extra Mission #05: Deep Labyrinth', category: 'extra-mission', editionOnly: 'na-pal-intl' },
  { id: 'em-06', label: 'Extra Mission #06: Boxemon (Secret White Capsule)', category: 'extra-mission', missable: true, editionOnly: 'na-pal-intl' },
  { id: 'em-07', label: 'Extra Mission #07: Gatling in the Wastes', category: 'extra-mission', editionOnly: 'na-pal-intl' },
  { id: 'em-08', label: 'Extra Mission #08: Lord of the Jungle', category: 'extra-mission', editionOnly: 'na-pal-intl' },
  { id: 'em-09', label: 'Extra Mission #09: Cait Versus the World (Cait Sith)', category: 'extra-mission', editionOnly: 'na-pal-intl' },
  { id: 'em-10', label: 'Extra Mission #10: Missilebreaker Melee', category: 'extra-mission', editionOnly: 'na-pal-intl' },
  { id: 'em-11', label: "Extra Mission #11: Collector's Mind", category: 'extra-mission', editionOnly: 'na-pal-intl' },
  { id: 'em-12', label: 'Extra Mission #12: Vincent the Destroyer', category: 'extra-mission', editionOnly: 'na-pal-intl' },
  { id: 'em-13', label: 'Extra Mission #13: Rains of Gehenna', category: 'extra-mission', editionOnly: 'na-pal-intl' },
  { id: 'em-14', label: 'Extra Mission #14: Vincent the Grappler', category: 'extra-mission', editionOnly: 'na-pal-intl' },
  { id: 'em-15', label: 'Extra Mission #15: Red and Blue (Azul + Rosso)', category: 'extra-mission', editionOnly: 'na-pal-intl' },
  { id: 'em-16', label: 'Extra Mission #16: Stygian Sewers', category: 'extra-mission', editionOnly: 'na-pal-intl' },
  { id: 'em-17', label: 'Extra Mission #17: Messenger From Hell', category: 'extra-mission', editionOnly: 'na-pal-intl' },
  { id: 'em-18', label: 'Extra Mission #18: Badlands', category: 'extra-mission', editionOnly: 'na-pal-intl' },
  { id: 'em-19', label: 'Extra Mission #19: Chamber of Ghosts (Secret White Capsule)', category: 'extra-mission', missable: true, editionOnly: 'na-pal-intl' },
  { id: 'em-20', label: 'Extra Mission #20: Deep Tower', category: 'extra-mission', editionOnly: 'na-pal-intl' },
  { id: 'em-21', label: 'Extra Mission #21: Cait Versus the Crimson (Cait Sith)', category: 'extra-mission', editionOnly: 'na-pal-intl' },
  { id: 'em-22', label: 'Extra Mission #22: Shinra Manor Prime', category: 'extra-mission', editionOnly: 'na-pal-intl' },
  { id: 'em-23', label: 'Extra Mission #23: Rampart Rubble', category: 'extra-mission', editionOnly: 'na-pal-intl' },
  { id: 'em-24', label: 'Extra Mission #24: Contra Kalm', category: 'extra-mission', editionOnly: 'na-pal-intl' },
  { id: 'em-25', label: 'Extra Mission #25: Missilebreaker Deathmatch (Secret White Capsule)', category: 'extra-mission', missable: true, editionOnly: 'na-pal-intl' },
  { id: 'em-26', label: 'Extra Mission #26: Cait Versus the Cerulean (Cait Sith)', category: 'extra-mission', editionOnly: 'na-pal-intl' },
  { id: 'em-27', label: 'Extra Mission #27: Vincent the Beast', category: 'extra-mission', editionOnly: 'na-pal-intl' },
  { id: 'em-28', label: 'Extra Mission #28: Cyclopean Causeway', category: 'extra-mission', editionOnly: 'na-pal-intl' },
  { id: 'em-29', label: 'Extra Mission #29: Trick Arc', category: 'extra-mission', editionOnly: 'na-pal-intl' },
  { id: 'em-30', label: 'Extra Mission #30: 100,000 Needles', category: 'extra-mission', editionOnly: 'na-pal-intl' },
  { id: 'em-31', label: 'Extra Mission #31: Cait Versus the Bull (Cait Sith)', category: 'extra-mission', editionOnly: 'na-pal-intl' },
  { id: 'em-32', label: 'Extra Mission #32: Deepground Soldiers', category: 'extra-mission', editionOnly: 'na-pal-intl' },
  { id: 'em-33', label: 'Extra Mission #33: Shieldbreaker', category: 'extra-mission', editionOnly: 'na-pal-intl' },
  { id: 'em-34', label: 'Extra Mission #34: Spiral', category: 'extra-mission', editionOnly: 'na-pal-intl' },
  { id: 'em-35', label: 'Extra Mission #35: One-Handed', category: 'extra-mission', editionOnly: 'na-pal-intl' },
  { id: 'em-36', label: 'Extra Mission #36: Black Widow Tetra', category: 'extra-mission', editionOnly: 'na-pal-intl' },
  { id: 'em-37', label: 'Extra Mission #37: Gatling Shower', category: 'extra-mission', editionOnly: 'na-pal-intl' },
  { id: 'em-38', label: 'Extra Mission #38: Go with the Flow (Secret White Capsule)', category: 'extra-mission', missable: true, editionOnly: 'na-pal-intl' },
  { id: 'em-39', label: 'Extra Mission #39: Brotherly Love (Nero + Weiss)', category: 'extra-mission', editionOnly: 'na-pal-intl' },
  { id: 'em-40', label: 'Extra Mission #40: Unlimited DG', category: 'extra-mission', editionOnly: 'na-pal-intl' },
  { id: 'em-41', label: 'Extra Mission #41: Drumline', category: 'extra-mission', editionOnly: 'na-pal-intl' },
  { id: 'em-42', label: 'Extra Mission #42: Two-Handed (100 Dual Horns)', category: 'extra-mission', editionOnly: 'na-pal-intl' },
  { id: 'em-43', label: 'Extra Mission #43: Cait Versus the Empowered (Cait Sith)', category: 'extra-mission', editionOnly: 'na-pal-intl' },
  { id: 'em-44', label: 'Extra Mission #44: Deepground (Tsviets Quartet)', category: 'extra-mission', editionOnly: 'na-pal-intl' },
  { id: 'em-45', label: 'Extra Mission #45: Stronghold Impervious', category: 'extra-mission', editionOnly: 'na-pal-intl' },
  { id: 'em-46', label: 'Extra Mission #46: An Invitation to Illusion (Secret White Capsule)', category: 'extra-mission', missable: true, editionOnly: 'na-pal-intl' },
];

const MILESTONE_TRACKABLES: TrackableItem[] = [
  { id: 'ms-clear-story', label: 'Clear Main Story (Chapters 1-12)', category: 'milestone', chapterId: 'ch12' },
  { id: 'ms-secret-ending', label: 'Unlock Secret Ending & Capsule #82 ("G")', category: 'milestone', chapterId: 'ch12', missable: true },
  { id: 'ms-ex-hard-clear', label: 'Clear Ex-Hard Mode (NG+)', category: 'milestone', editionOnly: 'na-pal-intl' },
  { id: 'ms-event-viewer-82', label: 'Event Viewer 100% — All 82 Memory Capsules', category: 'milestone', chapterId: 'ch12' },
  { id: 'ms-art-gallery', label: 'Art Gallery 100% — Red Extra Mission Capsules', category: 'milestone', editionOnly: 'na-pal-intl' },
  { id: 'ms-character-viewer', label: 'Character Viewer 100% — Yellow Extra Mission Capsules', category: 'milestone', editionOnly: 'na-pal-intl' },
  { id: 'ms-sound-gallery', label: 'Sound Gallery 100% — Green Extra Mission Capsules', category: 'milestone', editionOnly: 'na-pal-intl' },
  { id: 'ms-omega-reports-all', label: 'Collect All 8 Omega Reports', category: 'milestone', chapterId: 'ch12' },
  { id: 'ms-ultima-weapon', label: 'Forge the Ultima Weapon (250,000 Gil)', category: 'milestone', chapterId: 'ch8', missable: true },
  { id: 'ms-adjuster-trio', label: 'Collect S, M & L Adjuster Pendants', category: 'milestone', chapterId: 'ch8', missable: true },
  { id: 'ms-manasoul', label: 'Forge the Manasoul Option (Passive MP Regen)', category: 'milestone', chapterId: 'ch6', editionOnly: 'na-pal-intl' },
  { id: 'ms-all-46-extra-missions', label: 'Clear All 46 Extra Missions (Incl. 5 Secrets)', category: 'milestone', editionOnly: 'na-pal-intl' },
  { id: 'ms-all-12-s-rank', label: 'Earn S in Every Category Across 13 Story Stages', category: 'milestone' },
  { id: 'ms-ra-base-set', label: 'RetroAchievements Base Mastery (173 / 1,032 pts)', category: 'milestone', editionOnly: 'na-pal-intl' },
  { id: 'ms-ra-ex-hard-bosses', label: 'Ex-Hard Boss Challenges (RetroAchievements)', category: 'milestone', editionOnly: 'na-pal-intl' },
  { id: 'ms-ra-lv1-hard-s-rank', label: 'RetroAchievements Bonus — Level 1 Hard S-Rank (11 / 275 pts)', category: 'milestone', editionOnly: 'na-pal-intl' },
];

export const TRACKABLE_ITEMS: TrackableItem[] = [
  ...WALKTHROUGH_TRACKABLES,
  ...G_REPORT_TRACKABLES,
  ...OMEGA_REPORT_TRACKABLES,
  ...EXTRA_MISSION_TRACKABLES,
  ...MILESTONE_TRACKABLES,
];

export const TRACKABLE_MAP: Record<string, TrackableItem> = Object.fromEntries(
  TRACKABLE_ITEMS.map((item) => [item.id, item]),
);

export const ALL_TRACKABLE_IDS: string[] = TRACKABLE_ITEMS.map((item) => item.id);

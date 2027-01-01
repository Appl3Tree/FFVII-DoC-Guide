export type EditionMode = 'na-pal-intl' | 'jp-2006';
export type GuideMode = 'completionist' | 'story';
export type ThemeMode = 'dark' | 'light';

export type NavTabId =
  | 'hub'
  | 'walkthrough'
  | 'collectibles'
  | 'weapons'
  | 'extra-missions'
  | 'codex'
  | 'achievements'
  | 'notes';

export type ChapterId =
  | 'ch1'
  | 'ch2'
  | 'ch3'
  | 'ch4'
  | 'ch5'
  | 'ch6'
  | 'ch7'
  | 'ch8'
  | 'ch9'
  | 'ch10'
  | 'ch11'
  | 'ch12';

export interface RichTextSegment {
  text: string;
  spoiler?: boolean;
  alias?: string;
}

export interface WalkthroughPickup {
  id: string;
  name: string;
  location: string;
  missable?: boolean;
  category:
    | 'g-report'
    | 'capsule-batch'
    | 'weapon-pickup'
    | 'stage-mission'
    | 'omega-report'
    | 'part-drop';
}

export interface InlineBossGuide {
  name: string;
  spoilerAlias?: string;
  keyAttacks: string;
  recommendedLoadout: string;
  strategy: string[];
  rewards: string;
}

export interface InlineShopEntry {
  shopName: string;
  note: string;
  items: { name: string; price: string; effect?: string }[];
}

export interface WalkthroughStop {
  id: string;
  order: number;
  chapterId: ChapterId;
  chapterLabel: string;
  title: string;
  spoilerTitle?: string;
  area: string;
  capsuleCount: number;
  cutoffWarning?: string;
  editionDelta?: {
    naPalIntl: string;
    jp2006: string;
  };
  summary: string;
  steps: (string | { naPalIntl?: string; jp2006?: string })[];
  pickups: WalkthroughPickup[];
  inlineEnemies: string[];
  inlineShops?: InlineShopEntry[];
  boss?: InlineBossGuide;
  storyModeEssential?: boolean;
}

export interface GReportEntry {
  id: string;
  number: number;
  title: string;
  chapterId: ChapterId;
  chapterLabel: string;
  coordinates: string;
  exactLocation: string;
  requirement: string;
}

export interface OmegaReportEntry {
  id: string;
  number: number;
  chapterLabel: string;
  locationNote: string;
}

export interface SRankMetricEntry {
  id: string;
  category: string;
  rule: string;
  ch1Benchmark: string;
  tip: string;
}

export interface WeaponFrameEntry {
  id: string;
  family: 'Handgun' | 'Machine Gun' | 'Rifle' | 'Special';
  name: string;
  branch?: string;
  statsSummary: string;
  upgradeCost: string;
  acquisition: string;
  role: string;
}

export interface GunPartEntry {
  id: string;
  slot: 'Barrel' | 'Option' | 'Pendant' | 'Rail Mount';
  name: string;
  upgradeLadder: string;
  weight: string;
  effect: string;
}

export interface MateriaEntry {
  id: string;
  name: string;
  behavior: string;
  powerByLevel: string;
  mpNaPal: string;
  mpJp2006: string;
  bestUse: string;
}

export interface ExtraMissionEntry {
  id: string;
  number: number;
  name: string;
  playable: 'Vincent' | 'Cait Sith';
  objective: string;
  category: 'Standard' | 'Secret (White Capsule)' | 'Cait Sith' | 'Boss Rematch';
  unlockNote?: string;
  tip: string;
}

export type BestiaryCategory =
  | 'Story Boss'
  | 'Deepground Troops'
  | 'Turrets & Security'
  | 'Mechs & Aircraft'
  | 'Wildlife & Mutants';

export interface BestiaryEntry {
  id: string;
  name: string;
  spoilerAlias?: string;
  category: BestiaryCategory;
  chapters: string;
  weakPoint: string;
  keyAttacks: string;
  tactics: string;
  referenceTip?: string;
}

export interface JukeboxSectionEntry {
  id: string;
  title: string;
  note: string;
  items: { name: string; cost: string; detail: string }[];
}

export interface UnlockableMilestoneEntry {
  id: string;
  title: string;
  category: 'Ending & Modes' | 'Galleries' | 'Weapons' | 'Mastery' | 'RetroAchievements';
  requirement: string;
  tip: string;
  editionOnly?: 'na-pal-intl';
}

export interface GuidePreferences {
  theme: ThemeMode;
  spoilerSafe: boolean;
  editionMode: EditionMode;
  guideMode: GuideMode;
}

export interface GuideStateV2 {
  schemaVersion: 2;
  checked: Record<string, boolean>;
  preferences: GuidePreferences;
  notes: string;
  lastVisitedStopId?: string;
  updatedAt: number;
}

export interface CompanionState {
  activeTab: NavTabId;
  activeChapterFilter: ChapterId | 'all';
  showOnlyGReportsAndSecrets: boolean;
}

export type SyncStatus = 'local-only' | 'idle' | 'syncing' | 'synced' | 'conflict' | 'error';

export interface SyncConflict {
  localState: GuideStateV2;
  cloudState: GuideStateV2;
  onlyLocalIds: string[];
  onlyCloudIds: string[];
}

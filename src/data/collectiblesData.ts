import type {
  GReportEntry,
  OmegaReportEntry,
  SRankMetricEntry,
} from '../types/guide';

export const G_REPORTS: GReportEntry[] = [
  {
    id: 'grep-01',
    number: 1,
    title: 'Taboo',
    chapterId: 'ch8',
    chapterLabel: 'Ch. 8, Part 2: Fight for the Central Complex',
    coordinates: 'Coord C-3 (Central Complex Long Hall)',
    exactLocation:
      'In the long hall past the shop jukebox, climb the ladder behind the heavy machine gun and go west to the half-open bulkhead. Crouch behind the laser barricade and snipe approaching Deepground troops until a WRO soldier strikes the control panel 40 times (up to 3 WRO soldiers rotate in; losing all 3 seals the path). Once the barricade drops, crawl under, clear the stairs ambush, and climb the upper ladder to C-3 for G-Report #01.',
    requirement:
      'Required (1 of 3) in a single playthrough to unlock the post-credits Secret Ending and spawn Memory Capsule #82 on replay.',
  },
  {
    id: 'grep-02',
    number: 2,
    title: 'A Single Record',
    chapterId: 'ch10',
    chapterLabel: "Ch. 10: Shinra's Dark Secret",
    coordinates: 'Coord N-10 (Deepground Ruins)',
    exactLocation:
      'After riding the rail cart and defeating the trooper who drops a Cardkey, head to map coordinates N-10. Look on the shingles under the metal stairs, behind the metal sheet hanging from the catwalk.',
    requirement:
      'Required (2 of 3) in a single playthrough to unlock the post-credits Secret Ending and spawn Memory Capsule #82 on replay.',
  },
  {
    id: 'grep-03',
    number: 3,
    title: 'Below Midgar',
    chapterId: 'ch11',
    chapterLabel: 'Ch. 11: Beginnings',
    coordinates: 'Coord C-6 (Lower Mako Reactor 0)',
    exactLocation:
      'Enter the coord C-6 chamber containing 4 Mako Points, DG Elites, and a rising circular central platform. Ride the circular lift to the upper level and jump onto the pipe in the north corner to collect G-Report #03.',
    requirement:
      'Required (3 of 3) in a single playthrough to unlock the post-credits Secret Ending and spawn Memory Capsule #82 on replay.',
  },
];

export const OMEGA_REPORTS: OmegaReportEntry[] = [
  {
    id: 'omega-01',
    number: 1,
    chapterLabel: 'Ch. 5: Manor of Despair',
    locationNote:
      'Discovery — Obtained immediately after the Shinra Manor lab flashback cutscene. Optional lore diary only (does not affect endings or unlocks).',
  },
  {
    id: 'omega-02',
    number: 2,
    chapterLabel: 'Ch. 5: Manor of Despair',
    locationNote:
      'No New Findings — Shinra Manor basement west wing (coord B-6/B-7): behind the crates in the second of the two linked rooms outside the flashback lab. Optional lore diary only.',
  },
  {
    id: 'omega-03',
    number: 3,
    chapterLabel: 'Ch. 5: Manor of Despair',
    locationNote:
      'Alternate Theories — Shinra Manor 2F west wing (coord B-7): behind the crates and barrels in the room at the end of the hall. Optional lore diary only.',
  },
  {
    id: 'omega-04',
    number: 4,
    chapterLabel: 'Ch. 5: Manor of Despair',
    locationNote:
      'The Terrasystem — Shinra Manor 1F east wing (coord J-9/J-10): down the narrow hall beside the curved staircase, behind the crates/bookcase in the end room. Optional lore diary only.',
  },
  {
    id: 'omega-05',
    number: 5,
    chapterLabel: 'Ch. 8, Part 1: Midgar Assault',
    locationNote:
      'Omega and Chaos — Midgar Trainyard station shed (coord I-9/I-11): right after the 9-WRO rescue yard, enter the train garage and check behind the concrete train stopper inside the entrance. Optional lore diary only.',
  },
  {
    id: 'omega-06',
    number: 6,
    chapterLabel: "Ch. 10: Shinra's Dark Secret",
    locationNote:
      'Impurities — Deepground Outer Wall (coord H-7): after clearing the opening Gargoyles for the Cardkey, drop through the unlocked gate and turn back on the landing directly underneath it. Optional lore diary only.',
  },
  {
    id: 'omega-07',
    number: 7,
    chapterLabel: 'Ch. 12, Part 1: Omega and Chaos',
    locationNote:
      'Omega Report #7 ([[SPOILER:Vincent\'s awakened final form|Chaos]]) — Midgar Sky second platform (coord E-8): circle around the fence into the narrow west lane between two containers/machinery blocks. Optional lore diary only.',
  },
  {
    id: 'omega-08',
    number: 8,
    chapterLabel: 'Ch. 12, Part 1: Omega and Chaos',
    locationNote:
      'Protomateria — Midgar Sky second platform (coord F-7): climb the east stairs past Report #7, cross the bridge to the circular structure, and circle behind the rusty console. Optional lore diary only.',
  },
];

export const S_RANK_METRICS: SRankMetricEntry[] = [
  {
    id: 'srank-targets',
    category: 'Targets Destroyed',
    rule: 'Total enemies and breakable targets destroyed during the chapter.',
    ch1Benchmark: '> 162',
    tip: 'Clear optional waves and Stage Mission ambushes before walking into the next room.',
  },
  {
    id: 'srank-accuracy',
    category: 'Accuracy Rate',
    rule: 'Percentage of your fired shots that hit a target.',
    ch1Benchmark: '> 75%',
    tip: 'Use Cerberus or Hydra instead of spraying with Griffon, and add Master N Barrel or Adjuster pendants for tighter aim.',
  },
  {
    id: 'srank-damage',
    category: 'Damage Sustained',
    rule: 'Total HP you lose across the chapter (lower is better).',
    ch1Benchmark: '< 950',
    tip: 'On Ex-Hard, pair Guard N Barrel with Cerberus Relief gamma, and dash sideways out of missiles and beams.',
  },
  {
    id: 'srank-crits',
    category: 'Critical Hits',
    rule: 'Weak-point hits and headshots (shown in orange numbers).',
    ch1Benchmark: '> 140',
    tip: 'Aim for heads, Sweeper white rear fuel tanks, Bull Head power boxes, and sword heavies’ nose cones.',
  },
  {
    id: 'srank-chains',
    category: 'Kill Chains',
    rule: 'Kills chained together quickly — breaking crates and barrels keeps a chain alive.',
    ch1Benchmark: '> 140',
    tip: 'Shoot wooden crates and barrels between enemy groups to keep your chain going.',
  },
  {
    id: 'srank-items',
    category: 'Items Used',
    rule: 'Consumable items used during the chapter (lower is better).',
    ch1Benchmark: '< 6',
    tip: 'Use Mako Points and Manasoul MP recovery instead of burning Ethers, and save stronger heals so you use fewer items.',
  },
  {
    id: 'srank-magic',
    category: 'Magic Cast',
    rule: 'Total Materia spells cast during the chapter (Limit Breaks in JP 2006).',
    ch1Benchmark: '> 8',
    tip: 'Stand next to an unused Mako Point and fire off extra low-cost spells to hit your count safely.',
  },
  {
    id: 'srank-mako',
    category: 'Mako Collected',
    rule: 'Share of the chapter’s Mako Points you used.',
    ch1Benchmark: '> 90%',
    tip: 'Touch every Mako Point along the way. If your MP bar is full, cast one spell so you can absorb it.',
  },
  {
    id: 'srank-kos',
    category: 'Times KO\'d',
    rule: 'How many times you see the Game Over screen.',
    ch1Benchmark: '0',
    tip: 'Keep a Phoenix Down active for heavy late-game attacks like Shadow Orbs and Meteor.',
  },
  {
    id: 'srank-time',
    category: 'Time',
    rule: 'How long you took to finish the chapter.',
    ch1Benchmark: '< 20:00',
    tip: 'On Hard and Ex-Hard, the clock keeps running in the menu. Set up all three guns before you start.',
  },
];

export const SCORED_STAGE_ORDER = [
  '1',
  '2',
  '3',
  '4',
  '5',
  '6',
  '8-1',
  '8-2',
  '9',
  '10',
  '11',
  '12-1',
  '12-2',
] as const;

export type ScoredStageKey = (typeof SCORED_STAGE_ORDER)[number];

export interface StageSRankThreshold {
  stage: ScoredStageKey;
  stageLabel: string;
  targets: string;
  accuracy: string;
  damage: string;
  crits: string;
  chains: string;
  items: string;
  magic: string;
  mako: string;
  kos: string;
  time: string;
  normalHardNote?: string;
}

// Published Ex-Hard S-Rank thresholds (corroborated across GoeTeeks #44992 and BradyGames Official Strategy Guide).
// Note: published tables write '>' / '<' against adjacent A-rank bounds (e.g., S >162 vs A 161-150; S <6 vs A 7-10),
// so exact boundary integers (162 targets, 6 items, etc.) fall in the S bracket in-game (verified in vinheim #60702 logs).
export const EX_HARD_S_RANKS: Record<ScoredStageKey, StageSRankThreshold> = {
  '1': {
    stage: '1',
    stageLabel: 'Ch. 1: Sea of Flames',
    targets: '>162',
    accuracy: '>75%',
    damage: '<950',
    crits: '>140',
    chains: '>140',
    items: '<6',
    magic: '>8',
    mako: '>90%',
    kos: '0',
    time: '<20:00',
    normalHardNote: 'Normal/Hard lowers Targets (>100), Crits (>90), Chains (>80), and tightens Items (<5).',
  },
  '2': {
    stage: '2',
    stageLabel: 'Ch. 2: Showdown in the Wastes',
    targets: '>65',
    accuracy: '>15%',
    damage: '<1000',
    crits: '>15',
    chains: '>35',
    items: '<3',
    magic: '>8',
    mako: '100%',
    kos: '0',
    time: '<11:40',
    normalHardNote: 'All 4 Mako Points (3 at crash site + 1 at Pegasus Riders gate) are required for 100% Mako.',
  },
  '3': {
    stage: '3',
    stageLabel: 'Ch. 3: Silent Edge',
    targets: '>100',
    accuracy: '>75%',
    damage: '<1650',
    crits: '>80',
    chains: '>40',
    items: '<7',
    magic: '>8',
    mako: '>90%',
    kos: '0',
    time: '<20:00',
    normalHardNote: 'Hidden Snipers: 15 on Normal, 26 on Ex-Hard. On Normal and Hard, aim for >70 Targets, >45 Crits, >30 Chains, and <6 Items Used.',
  },
  '4': {
    stage: '4',
    stageLabel: 'Ch. 4: Headquarters Under Siege',
    targets: '>95',
    accuracy: '>60%',
    damage: '<1600',
    crits: '>63',
    chains: '>45',
    items: '<10',
    magic: '>8',
    mako: '>90%',
    kos: '0',
    time: '<25:00',
    normalHardNote: 'Normal/Hard lowers Targets (>72), Crits (>40), Items (<3), Magic (3+), and allows <1999 Damage.',
  },
  '5': {
    stage: '5',
    stageLabel: 'Ch. 5: Manor of Despair',
    targets: '>170',
    accuracy: '>80%',
    damage: '<4300',
    crits: '>120',
    chains: '>105',
    items: '<12',
    magic: '>10',
    mako: '>90%',
    kos: '0',
    time: '<45:00',
    normalHardNote: 'Defeat all 33 Sahagin (0/33) on NA Normal, compared with 65 on Ex-Hard. Check the mission counter before leaving.',
  },
  '6': {
    stage: '6',
    stageLabel: 'Ch. 6: Deepground Strikes Back',
    targets: '>120',
    accuracy: '>70%',
    damage: '<3800',
    crits: '>125',
    chains: '>80',
    items: '<8',
    magic: '>8',
    mako: '>90%',
    kos: '0',
    time: '<25:00',
  },
  '8-1': {
    stage: '8-1',
    stageLabel: 'Ch. 8-1: Midgar Assault',
    targets: '>95',
    accuracy: '>80%',
    damage: '<4300',
    crits: '>55',
    chains: '>65',
    items: '<7',
    magic: '>8',
    mako: '>90%',
    kos: '0',
    time: '<26:40',
  },
  '8-2': {
    stage: '8-2',
    stageLabel: 'Ch. 8-2: Fight for the Central Complex',
    targets: '>70',
    accuracy: '>70%',
    damage: '<5000',
    crits: '>50',
    chains: '>80',
    items: '<10',
    magic: '>8',
    mako: '>90%',
    kos: '0',
    time: '<28:20',
    normalHardNote: 'Normal/Hard lowers Chains to >70.',
  },
  '9': {
    stage: '9',
    stageLabel: 'Ch. 9: An Empire in Ruins',
    targets: '>170',
    accuracy: '>75%',
    damage: '<5000',
    crits: '>90',
    chains: '>100',
    items: '<9',
    magic: '>8',
    mako: '>90%',
    kos: '0',
    time: '<40:00',
    normalHardNote: 'Normal/Hard lowers Targets (>120), Crits (>60), Chains (>80), and Items (<8).',
  },
  '10': {
    stage: '10',
    stageLabel: "Ch. 10: Shinra's Dark Secret",
    targets: '>210',
    accuracy: '>43%',
    damage: '<15000',
    crits: '>75',
    chains: '>165',
    items: '<17',
    magic: '>11',
    mako: '>90%',
    kos: '0',
    time: '<66:40',
    normalHardNote: 'On Normal and Hard, aim for >200 Targets, >60 Critical Hits, and >150 Kill Chains. The time of 66:40 is 1 hour, 6 minutes, and 40 seconds.',
  },
  '11': {
    stage: '11',
    stageLabel: 'Ch. 11: Beginnings',
    targets: '>100',
    accuracy: '>60%',
    damage: '<20000',
    crits: '>90',
    chains: '>35',
    items: '<14',
    magic: '>8',
    mako: '>90%',
    kos: '0',
    time: '<53:20',
    normalHardNote: 'Use fewer than 14 items for a safe Ex-Hard S-Rank target (the exact cutoff is hidden in-game, so staying under 14 is the safest target).',
  },
  '12-1': {
    stage: '12-1',
    stageLabel: 'Ch. 12-1: Omega and Chaos',
    targets: '>75',
    accuracy: '>80%',
    damage: '<3000',
    crits: '>10',
    chains: '>50',
    items: '<2',
    magic: '>5',
    mako: 'N/A',
    kos: '0',
    time: '<15:00',
    normalHardNote: '0 Mako Points exist in Ch. 12-1 (Mako auto-grades S); carry MP/Ethers for >5 Magic Casts.',
  },
  '12-2': {
    stage: '12-2',
    stageLabel: 'Ch. 12-2: A Finale Chaotic',
    targets: '>80',
    accuracy: '>70%',
    damage: '<50',
    crits: '>20',
    chains: '>20',
    items: '<2',
    magic: '>5',
    mako: 'N/A',
    kos: '0',
    time: '<15:00',
    normalHardNote: 'Part 2 totals merge directly into Cumulative Ranking; <50 Damage Sustained requires near-hitless dodging.',
  },
};

export const EX_HARD_S_RANK_LIST: StageSRankThreshold[] = SCORED_STAGE_ORDER.map(
  (stage) => EX_HARD_S_RANKS[stage],
);

export const CUMULATIVE_S_RANK_SUMMARY = {
  exHard:
    'Targets >1512 | Accuracy >67% | Damage <65,560 | Crits >933 | Chains >790 | Items <112 | Magic >103 | Mako >91% | KOs 0 | Time <6:31:20',
  normalHard:
    'Targets >1280 | Accuracy >67% | Damage <65,560 | Crits >725 | Chains >790 | Items <96 | Magic >103 | Mako >91% | KOs 0 | Time <6:31:20',
};

export const EXTRA_CAPSULE_COLORS: {
  color: string;
  destroyMethod: string;
  unlocks: string;
}[] = [
  {
    color: 'Red Capsule',
    destroyMethod: 'Hit it with a melee attack.',
    unlocks: 'Art Gallery illustrations (concept art & promotional pieces)',
  },
  {
    color: 'Yellow Capsule',
    destroyMethod: 'Destroy with Bullets (any firearm)',
    unlocks: 'Character Viewer (3D character & boss models)',
  },
  {
    color: 'Green Capsule',
    destroyMethod: 'Destroy with Magic (Fire, Blizzard, or Thunder Materia)',
    unlocks: 'Sound Gallery (music tracks)',
  },
  {
    color: 'White Capsule',
    destroyMethod: 'Destroy with nearby Explosive Barrel or Mine blast',
    unlocks:
      '5 Secret Extra Missions (M5 -> #6 Boxemon, M18 -> #19 Chamber of Ghosts, M24 -> #25 Missilebreaker Deathmatch, M37 -> #38 Go with the Flow, M45 -> #46 An Invitation to Illusion)',
  },
];

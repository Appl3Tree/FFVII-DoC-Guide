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
      'After riding the rail cart and defeating the trooper who drops a Cardkey, navigate to map coordinates N-10. Look on the shingles beneath the flight of metal stairs behind a protruding metal sheet hanging from a catwalk.',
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
    rule: 'Total enemies and destructible targets eliminated during the chapter.',
    ch1Benchmark: '> 162',
    tip: 'Clear every optional spawn wave and Stage Mission ambush before crossing room exit triggers.',
  },
  {
    id: 'srank-accuracy',
    category: 'Accuracy Rate',
    rule: 'Percentage of fired bullets that connect with valid targets.',
    ch1Benchmark: '> 75%',
    tip: 'Favor Cerberus or Hydra over full-auto Griffon spray; pair with Master N Barrel or Adjuster pendants.',
  },
  {
    id: 'srank-damage',
    category: 'Damage Sustained',
    rule: 'Total HP lost across the entire stage (lower is better).',
    ch1Benchmark: '< 950',
    tip: 'Equip Guard N Barrel + Cerberus Relief gamma in Ex-Hard and strafe-dash telegraphed missiles and beams.',
  },
  {
    id: 'srank-crits',
    category: 'Critical Hits',
    rule: 'Orange-number weak-point and headshot hits landed.',
    ch1Benchmark: '> 140',
    tip: 'Aim at enemy heads, Sweeper white rear fuel tanks, Bull Head power boxes, and Heavy Sword nose cones.',
  },
  {
    id: 'srank-chains',
    category: 'Kill Chains',
    rule: 'Count of rapid consecutive eliminations initiated — breakable barrels and wooden boxes count!',
    ch1Benchmark: '> 140',
    tip: 'Bridge gaps between enemy groups by shooting crates and barrels to preserve and rack up high Kill Chains.',
  },
  {
    id: 'srank-items',
    category: 'Items Used',
    rule: 'Total consumable items used during the stage (lower is better).',
    ch1Benchmark: '< 6',
    tip: 'Rely on level-up heals, Mako Points, and Manasoul passive MP regen instead of burning Potions and Ethers.',
  },
  {
    id: 'srank-magic',
    category: 'Magic Cast',
    rule: 'Total Materia spells cast over the course of the stage.',
    ch1Benchmark: '> 8',
    tip: 'Stand beside a full Mako Point and fire spare Fire or Thunder spells to hit the S-Rank cast quota risk-free.',
  },
  {
    id: 'srank-mako',
    category: 'Mako Collected',
    rule: 'Percentage of Mako Points activated in the stage.',
    ch1Benchmark: '> 90%',
    tip: 'Touch every Mako Point along your route even when MP is full — casting one quick spell lets you absorb it cleanly.',
  },
  {
    id: 'srank-kos',
    category: 'Times KO\'d',
    rule: 'Total deaths or checkpoint restarts incurred.',
    ch1Benchmark: '0',
    tip: 'Keep a Phoenix Down on hand as emergency insurance for late-game Meteor or Shadow Orb spikes.',
  },
  {
    id: 'srank-time',
    category: 'Time',
    rule: 'Total clear time for the chapter (thresholds vary by stage).',
    ch1Benchmark: '< 20:00',
    tip: 'Remember that menu time NEVER pauses in Hard and Ex-Hard Mode — pre-build all 3 weapon slots before starting.',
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
    normalHardNote: 'Normal/Hard lowers Targets (>70), Crits (>45), Chains (>30), and Items (<6).',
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
    normalHardNote: 'Normal/Hard has fewer Sahagin (33 NA / 45 Int’l vs 65 Ex-Hard), lowering Targets/Crits/Chains.',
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
    normalHardNote: 'Normal/Hard lowers Targets (>200), Crits (>60), and Chains (>150); 66:40 = 1:06:40.',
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
    normalHardNote: 'BradyGames Ex-Hard table prints <17 Items (A: 18-26), while GoeTeeks lists <14 (A: 15-22); stay <=14 to clear both.',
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

export function exHardRankStep(stage: ScoredStageKey): string {
  const r = EX_HARD_S_RANKS[stage];
  const base =
    `S-Rank Thresholds (Ex-Hard — ${r.stageLabel}): Targets ${r.targets} | Accuracy ${r.accuracy} | ` +
    `Damage ${r.damage} | Crits ${r.crits} | Chains ${r.chains} | Items ${r.items} | ` +
    `Magic ${r.magic} | Mako ${r.mako} | KOs ${r.kos} | Time ${r.time}.`;
  return r.normalHardNote ? `${base} (${r.normalHardNote})` : base;
}

export const EXTRA_CAPSULE_COLORS: {
  color: string;
  destroyMethod: string;
  unlocks: string;
}[] = [
  {
    color: 'Red Capsule',
    destroyMethod: 'Destroy with Melee attacks (Square combos)',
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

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
    coordinates: 'Central Complex Long Hall (Past Jukebox)',
    exactLocation:
      'In the long hall after the shop jukebox, climb the ladder behind the heavy machine gun. Trigger and win the optional side mission protecting a WRO soldier behind a laser barricade from DG Sergeants for 40 seconds. Once the barricade drops, climb the stairs and upper ladder to claim G-Report #01.',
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
      'No New Findings — Located in the Shinra Manor hallway directly outside the flashback room. Optional lore diary only.',
  },
  {
    id: 'omega-03',
    number: 3,
    chapterLabel: 'Ch. 5: Manor of Despair',
    locationNote:
      'Alternate Theories — Located inside the room at the end of the second-floor hallway in Shinra Manor. Optional lore diary only.',
  },
  {
    id: 'omega-04',
    number: 4,
    chapterLabel: 'Ch. 5: Manor of Despair',
    locationNote:
      'The Terrasystem — Located inside the east room on the first floor of Shinra Manor. Optional lore diary only.',
  },
  {
    id: 'omega-05',
    number: 5,
    chapterLabel: 'Ch. 8, Part 2: Fight for the Central Complex',
    locationNote:
      'Omega Report #5 — Located behind a concrete barricade along the Midgar station / complex approach. Optional lore diary only.',
  },
  {
    id: 'omega-06',
    number: 6,
    chapterLabel: "Ch. 10: Shinra's Dark Secret",
    locationNote:
      'Impurities — Collected in the Deepground Ruins right after dropping down a second time. Optional lore diary only.',
  },
  {
    id: 'omega-07',
    number: 7,
    chapterLabel: 'Ch. 12, Part 1: Omega and Chaos',
    locationNote:
      'Omega Report #7 ([[SPOILER:Vincent\'s awakened final form|Chaos]]) — Inside the fenced-off area between two pieces of machinery in the Midgar Sky ruins. Optional lore diary only.',
  },
  {
    id: 'omega-08',
    number: 8,
    chapterLabel: 'Ch. 12, Part 1: Omega and Chaos',
    locationNote:
      'Protomateria — Up the stairs and around the upper structure past Omega Report #7 on the Midgar Sky platform. Optional lore diary only.',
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

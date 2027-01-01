import type { NavTabId } from '../types/guide';
import { resolveSpoilerString } from '../lib/spoilerText';
import { WALKTHROUGH_STOPS } from './walkthroughData';
import {
  EX_HARD_S_RANK_LIST,
  EXTRA_CAPSULE_COLORS,
  G_REPORTS,
  NORMAL_HARD_S_RANK_LIST,
  OMEGA_REPORTS,
  S_RANK_METRICS,
  S_RANK_POINT_FORMULA,
} from './collectiblesData';
import { TRACKABLE_ITEMS } from './trackables';

export interface SearchDoc {
  id: string;
  title: string;
  subtitle: string;
  tab: NavTabId;
  targetId?: string;
  keywords: string;
  badge: string;
  spoilerSafeTitle?: string;
  spoilerSafeSubtitle?: string;
  _titleLower: string;
  _subtitleLower: string;
  _keywordsLower: string;
  _safeTitleLower: string;
  _safeSubtitleLower: string;
  _safeKeywordsLower: string;
}

function makeDoc(input: {
  id: string;
  title: string;
  subtitle: string;
  tab: NavTabId;
  targetId?: string;
  keywords: string;
  badge: string;
  explicitSafeTitle?: string;
  explicitSafeSubtitle?: string;
}): SearchDoc {
  const title = resolveSpoilerString(input.title, false);
  const subtitle = resolveSpoilerString(input.subtitle, false);
  const spoilerSafeTitle = input.explicitSafeTitle
    ? resolveSpoilerString(input.explicitSafeTitle, true)
    : resolveSpoilerString(input.title, true);
  const spoilerSafeSubtitle = input.explicitSafeSubtitle
    ? resolveSpoilerString(input.explicitSafeSubtitle, true)
    : resolveSpoilerString(input.subtitle, true);
  const cleanKeywords = resolveSpoilerString(input.keywords, false);
  const safeKeywords = resolveSpoilerString(input.keywords, true);
  const combinedKeywords =
    safeKeywords !== cleanKeywords ? cleanKeywords + ' ' + safeKeywords : cleanKeywords;

  return {
    id: input.id,
    title,
    subtitle,
    tab: input.tab,
    targetId: input.targetId,
    keywords: combinedKeywords,
    badge: input.badge,
    spoilerSafeTitle: spoilerSafeTitle !== title ? spoilerSafeTitle : undefined,
    spoilerSafeSubtitle: spoilerSafeSubtitle !== subtitle ? spoilerSafeSubtitle : undefined,
    _titleLower: title.toLowerCase(),
    _subtitleLower: subtitle.toLowerCase(),
    _keywordsLower: combinedKeywords.toLowerCase(),
    _safeTitleLower: spoilerSafeTitle.toLowerCase(),
    _safeSubtitleLower: spoilerSafeSubtitle.toLowerCase(),
    _safeKeywordsLower: safeKeywords.toLowerCase(),
  };
}

const LAZY_TRACKABLE_TAB_MAP: Partial<
  Record<
    (typeof TRACKABLE_ITEMS)[number]['category'],
    { tab: NavTabId; badge: string }
  >
> = {
  'extra-mission': { tab: 'extra-missions', badge: 'Extra Mission' },
  milestone: { tab: 'achievements', badge: 'Milestone' },
};

export const CORE_SEARCH_DOCS: SearchDoc[] = [
  ...WALKTHROUGH_STOPS.flatMap((stop) => {
    const bossSpoilerAlias = stop.boss?.spoilerAlias;
    const bossNameLower = stop.boss?.name.toLowerCase();
    const stopDoc = makeDoc({
      id: 'wt:' + stop.id,
      title: stop.title,
      explicitSafeTitle: stop.spoilerTitle,
      subtitle: stop.chapterLabel + ' · ' + stop.area,
      tab: 'walkthrough',
      targetId: stop.id,
      keywords: [
        stop.chapterLabel,
        stop.area,
        stop.summary,
        ...stop.steps.flatMap((step) => typeof step === 'string' ? [step] : Object.values(step)),
        stop.capsuleCount + ' memory capsules',
        ...(stop.cutoffWarning ? [stop.cutoffWarning] : []),
        ...stop.inlineEnemies.map((enemy) => {
          if (bossSpoilerAlias && enemy.toLowerCase() === bossNameLower) {
            return '[[SPOILER:' + bossSpoilerAlias + '|' + enemy + ']]';
          }
          if (enemy === 'Omega Cocoon') return '[[SPOILER:Ch. 12 Finale Core|Omega Cocoon]]';
          if (enemy === 'Omega Leaf') return '[[SPOILER:Ch. 12-1 Floating Spawn|Omega Leaf]]';
          if (enemy === 'Omega Bud') return '[[SPOILER:Ch. 12 Core Spawn|Omega Bud]]';
          if (enemy === 'Weiss Empowered') return '[[SPOILER:Ch. 11 Final Boss|Weiss Empowered]]';
          if (enemy === 'Omega Weiss') return '[[SPOILER:Ch. 12 Final Boss|Omega Weiss]]';
          return enemy;
        }),
        ...(stop.boss
          ? [
              bossSpoilerAlias
                ? '[[SPOILER:' + bossSpoilerAlias + '|' + stop.boss.name + ']]'
                : stop.boss.name,
            ]
          : []),
      ].join(' '),
      badge: 'Walkthrough',
    });

    const pickupDocs = stop.pickups.map((p) =>
      makeDoc({
        id: 'pk:' + p.id,
        title: p.name,
        subtitle: stop.chapterLabel + ' · ' + p.location,
        tab: 'walkthrough',
        targetId: p.id,
        keywords:
          (stop.spoilerTitle
            ? '[[SPOILER:' + stop.spoilerTitle + '|' + stop.title + ']]'
            : stop.title) +
          ' ' +
          p.location +
          ' ' +
          p.category +
          ' ' +
          (p.missable ? 'missable secret' : ''),
        badge: p.missable ? 'Missable Pickup' : 'Pickup',
      }),
    );

    return [stopDoc, ...pickupDocs];
  }),

  ...G_REPORTS.map((r) =>
    makeDoc({
      id: 'grep:' + r.id,
      title: 'G-Report #0' + r.number + ': ' + r.title,
      subtitle: r.chapterLabel + ' · ' + r.coordinates,
      tab: 'collectibles',
      targetId: r.id,
      keywords:
        r.exactLocation +
        ' ' +
        r.requirement +
        ' g report secret ending capsule 82 missable',
      badge: 'G-Report',
    }),
  ),

  ...OMEGA_REPORTS.map((r) =>
    makeDoc({
      id: 'omega:' + r.id,
      title: 'Omega Report #0' + r.number,
      subtitle: r.chapterLabel,
      tab: 'collectibles',
      targetId: r.id,
      keywords: r.locationNote + ' omega report lore diary',
      badge: 'Omega Report',
    }),
  ),

  ...S_RANK_METRICS.map((m) =>
    makeDoc({
      id: 'srank:' + m.id,
      title: 'S-Rank: ' + m.category,
      subtitle: 'Chapter 1 Ex-Hard goal: ' + m.ch1Benchmark + ' · ' + m.rule,
      tab: 'collectibles',
      targetId: m.id,
      keywords: m.tip + ' s-rank evaluation grade benchmark',
      badge: 'S-Rank',
    }),
  ),

  makeDoc({
    id: 'srank:tables',
    title: 'All 13 Stages: Normal, Hard & Ex-Hard S-Rank Threshold Tables',
    subtitle: S_RANK_POINT_FORMULA.overallCutoffs,
    tab: 'collectibles',
    targetId: 'srank-tables',
    keywords:
      's-rank normal hard ex-hard table chapter 5 8-1 11 12-1 12-2 700 points mako ' +
      NORMAL_HARD_S_RANK_LIST.map((r) => `${r.stageLabel} ${r.targets} ${r.mako}`).join(' ') +
      ' ' +
      EX_HARD_S_RANK_LIST.map((r) => `${r.stageLabel} ${r.targets}`).join(' '),
    badge: 'S-Rank',
  }),

  ...EXTRA_CAPSULE_COLORS.map((c, idx) =>
    makeDoc({
      id: 'ecap:' + idx,
      title: 'Extra Mission ' + c.color,
      subtitle: c.destroyMethod,
      tab: 'collectibles',
      targetId: 'extra-capsule-color-' + idx,
      keywords: c.unlocks + ' memory capsule gallery secret mission',
      badge: 'Capsule Color',
    }),
  ),

  // Lightweight stubs for lazy datasets so instant search works before lazy chunks load;
  // mergeSearchDocs replaces them seamlessly with richer extended docs once loaded.
  ...TRACKABLE_ITEMS.flatMap((item) => {
    const meta = LAZY_TRACKABLE_TAB_MAP[item.category];
    if (!meta) return [];
    return [
      makeDoc({
        id: 'stub:' + item.id,
        title: item.label,
        subtitle: meta.badge + (item.missable ? ' · Secret / Missable' : ''),
        tab: meta.tab,
        targetId: item.id,
        keywords: item.label + ' ' + item.category + (item.missable ? ' missable secret' : ''),
        badge: meta.badge,
      }),
    ];
  }),
];

let cachedExtendedPromise: Promise<SearchDoc[]> | null = null;

export function loadExtendedSearchDocs(): Promise<SearchDoc[]> {
  if (!cachedExtendedPromise) {
    cachedExtendedPromise = (async () => {
      const [weaponsMod, missionsMod, achievementsMod, codexMod] = await Promise.all([
        import('./weaponsData'),
        import('./extraMissionsData'),
        import('./achievementsData'),
        import('./encyclopediaData'),
      ]);

      const docs: SearchDoc[] = [
        ...weaponsMod.WEAPON_FRAMES.map((w) =>
          makeDoc({
            id: 'wf:' + w.id,
            title: w.name,
            subtitle: w.family + (w.branch ? ' · ' + w.branch : '') + ' · ' + w.upgradeCost,
            tab: 'weapons',
            targetId: w.id,
            keywords:
              w.statsSummary +
              ' ' +
              w.acquisition +
              ' ' +
              w.role +
              ' weapon frame gunsmith customization',
            badge: w.family,
          }),
        ),

        ...weaponsMod.GUN_PARTS.map((p) =>
          makeDoc({
            id: 'gp:' + p.id,
            title: p.name,
            subtitle: p.slot + ' · WT ' + p.weight,
            tab: 'weapons',
            targetId: p.id,
            keywords: p.upgradeLadder + ' ' + p.effect + ' gun part barrel option pendant rail mount',
            badge: p.slot,
          }),
        ),

        ...weaponsMod.MATERIA_LIST.map((m) =>
          makeDoc({
            id: 'mat:' + m.id,
            title: m.name + ' Materia',
            subtitle: m.powerByLevel + ' · NA/PAL ' + m.mpNaPal,
            tab: 'weapons',
            targetId: m.id,
            keywords:
              m.behavior +
              ' ' +
              m.mpJp2006 +
              ' ' +
              m.bestUse +
              ' magic materia thundaga firaga blizzaga',
            badge: 'Materia',
          }),
        ),

        makeDoc({
          id: 'lb:info',
          title: weaponsMod.LIMIT_BREAK_INFO.title,
          subtitle: weaponsMod.LIMIT_BREAK_INFO.naPalRule,
          tab: 'weapons',
          targetId: 'limit-break-info',
          keywords:
            weaponsMod.LIMIT_BREAK_INFO.summary +
            ' ' +
            weaponsMod.LIMIT_BREAK_INFO.jp2006Rule +
            ' ' +
            weaponsMod.LIMIT_BREAK_INFO.forms
              .map((f) => f.name + ' ' + f.trigger + ' ' + f.availability + ' ' + f.effects)
              .join(' ') +
            ' galian beast limit breaker',
          badge: 'Limit Break',
        }),

        ...missionsMod.EXTRA_MISSIONS.map((em) =>
          makeDoc({
            id: 'em:' + em.id,
            title: '#' + em.number + ' ' + em.name,
            subtitle: em.playable + ' · ' + em.category + ' · ' + em.objective,
            tab: 'extra-missions',
            targetId: em.id,
            keywords:
              (em.unlockNote ?? '') +
              ' ' +
              em.tip +
              ' extra mission ' +
              (em.category === 'Secret (White Capsule)' ? 'white capsule secret' : ''),
            badge: em.category === 'Secret (White Capsule)' ? 'Secret Mission' : 'Extra Mission',
          }),
        ),

        ...missionsMod.EX_HARD_CARRYOVER.map((row, idx) =>
          makeDoc({
            id: 'exhard:' + idx,
            title: 'Ex-Hard Carry-Over: ' + row.element,
            subtitle: (row.carriesOver ? 'Carries Over' : 'Resets / Does Not Carry') + ' · ' + row.detail,
            tab: 'extra-missions',
            targetId: 'ex-hard-carryover-' + idx,
            keywords: 'ex-hard ng+ new game plus carry over ' + row.element + ' ' + row.detail,
            badge: 'Ex-Hard',
          }),
        ),

        ...missionsMod.EX_HARD_CHAPTER_NOTES.map((entry) =>
          makeDoc({
            id: 'exhard-note:' + entry.id,
            title: 'Ex-Hard Route: ' + entry.chapter,
            subtitle: entry.notes[0] ?? '',
            tab: 'extra-missions',
            targetId: entry.id,
            keywords: 'ex-hard ng+ new game plus ' + entry.chapter + ' ' + entry.notes.join(' '),
            badge: 'Ex-Hard',
          }),
        ),

        ...achievementsMod.UNLOCKABLE_MILESTONES.map((ms) =>
          makeDoc({
            id: 'ms:' + ms.id,
            title: ms.title,
            subtitle: ms.category + ' · ' + ms.requirement,
            tab: 'achievements',
            targetId: ms.id,
            keywords: ms.tip + ' unlockable milestone 100% completion retroachievements',
            badge: ms.category,
          }),
        ),

        makeDoc({
          id: 'ra:summary',
          title: 'RetroAchievements Main Set & Level 1 Hard S-Rank Bonus',
          subtitle:
            achievementsMod.RETROACHIEVEMENTS_SUMMARY.baseAchievements +
            ' Main (' +
            achievementsMod.RETROACHIEVEMENTS_SUMMARY.basePoints +
            ' pts) + ' +
            achievementsMod.RETROACHIEVEMENTS_SUMMARY.subsetAchievements +
            ' ' +
            achievementsMod.RETROACHIEVEMENTS_SUMMARY.subsetName,
          tab: 'achievements',
          targetId: 'ra-summary',
          keywords:
            achievementsMod.RETROACHIEVEMENTS_SUMMARY.pcsx2Tip +
            ' ' +
            achievementsMod.RETROACHIEVEMENTS_SUMMARY.sampleAchievements
              .map((a) => a.name + ' ' + a.note)
              .join(' ') +
            ' retroachievements pcsx2 jukebox lv1 hard s rank',
          badge: 'RetroAchievements',
        }),

        ...codexMod.BESTIARY_ENTRIES.map((b) =>
          makeDoc({
            id: 'bestiary:' + b.id,
            title: b.name,
            explicitSafeTitle: b.spoilerAlias
              ? b.spoilerAlias + ' (' + b.category + ')'
              : undefined,
            subtitle: b.category + ' · ' + b.chapters + ' · Weak Point: ' + b.weakPoint,
            tab: 'codex',
            targetId: b.id,
            keywords:
              (b.spoilerAlias ? '[[SPOILER:' + b.spoilerAlias + '|' + b.name + ']] ' : '') +
              b.keyAttacks +
              ' ' +
              b.tactics +
              ' ' +
              (b.referenceTip ?? '') +
              ' bestiary boss enemy codex',
            badge: b.category,
          }),
        ),

        ...codexMod.JUKEBOX_SECTIONS.map((j) =>
          makeDoc({
            id: 'jukebox:' + j.id,
            title: 'Jukebox: ' + j.title,
            subtitle: j.note,
            tab: 'codex',
            targetId: j.id,
            keywords:
              j.items.map((i) => i.name + ' ' + i.cost + ' ' + i.detail).join(' ') +
              ' jukebox shop terminal price gil',
            badge: 'Jukebox',
          }),
        ),
      ];

      return docs;
    })();
  }
  return cachedExtendedPromise;
}

export function mergeSearchDocs(core: SearchDoc[], extended: SearchDoc[]): SearchDoc[] {
  const map = new Map<string, SearchDoc>();
  for (const doc of core) {
    const key = doc.tab + ':' + (doc.targetId ?? doc.id);
    map.set(key, doc);
  }
  for (const doc of extended) {
    const key = doc.tab + ':' + (doc.targetId ?? doc.id);
    map.set(key, doc);
  }
  return Array.from(map.values());
}

export function searchDocs(
  docs: SearchDoc[],
  query: string,
  limit = 20,
  spoilerSafe = false,
): SearchDoc[] {
  const normalized = query.trim().toLowerCase();
  if (!normalized) return [];

  const tokens = normalized.split(/\s+/).filter(Boolean);
  const scored: { doc: SearchDoc; score: number }[] = [];

  for (const doc of docs) {
    const titleLower = spoilerSafe ? doc._safeTitleLower : doc._titleLower;
    const subtitleLower = spoilerSafe ? doc._safeSubtitleLower : doc._subtitleLower;
    const keywordsLower = spoilerSafe ? doc._safeKeywordsLower : doc._keywordsLower;

    let score = 0;
    let matchedAll = true;

    for (const token of tokens) {
      let tokenScore = 0;
      if (titleLower === token) tokenScore = 120;
      else if (titleLower.startsWith(token)) tokenScore = 80;
      else if (titleLower.includes(token)) tokenScore = 50;
      else if (subtitleLower.includes(token)) tokenScore = 25;
      else if (keywordsLower.includes(token)) tokenScore = 10;

      if (tokenScore === 0) {
        matchedAll = false;
        break;
      }
      score += tokenScore;
    }

    if (matchedAll) {
      if (titleLower.includes(normalized)) score += 60;
      scored.push({ doc, score });
    }
  }

  scored.sort(
    (a, b) =>
      b.score - a.score ||
      (spoilerSafe
        ? a.doc._safeTitleLower.localeCompare(b.doc._safeTitleLower)
        : a.doc.title.localeCompare(b.doc.title)),
  );
  return scored.slice(0, limit).map((entry) => entry.doc);
}

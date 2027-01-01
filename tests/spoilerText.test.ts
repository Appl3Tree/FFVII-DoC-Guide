import { describe, expect, it } from 'vitest';
import {
  EX_HARD_S_RANK_LIST,
  NORMAL_HARD_S_RANKS,
  NORMAL_HARD_S_RANK_LIST,
} from '../src/data/collectiblesData';
import { BESTIARY_ENTRIES } from '../src/data/encyclopediaData';
import { parseSpoilerSegments, resolveSpoilerString } from '../src/lib/spoilerText';

describe('FFVII-DoC spoilerText', () => {
  it('fast-paths plain strings with no tokens', () => {
    const segs = parseSpoilerSegments('Collect Model Gun in Ch. 3');
    expect(segs).toEqual([{ text: 'Collect Model Gun in Ch. 3' }]);
  });

  it('redacts [[SPOILER:Alias|Secret]] when spoilerSafe is true and reveals when false', () => {
    const raw = 'Defeat [[SPOILER:Final Boss|Omega Weiss]] after [[SPOILER:Secret Ally|Chaos]] awakens.';
    expect(resolveSpoilerString(raw, true)).toBe('Defeat Final Boss after Secret Ally awakens.');
    expect(resolveSpoilerString(raw, false)).toBe('Defeat Omega Weiss after Chaos awakens.');
  });

  it('populates all 13 Normal/Hard and Ex-Hard S-Rank stages with explicit caveats for unconfirmed cells', () => {
    expect(NORMAL_HARD_S_RANK_LIST.length).toBe(13);
    expect(EX_HARD_S_RANK_LIST.length).toBe(13);
    expect(NORMAL_HARD_S_RANKS['5'].targets).toBe('≥130');
    expect(NORMAL_HARD_S_RANKS['8-1'].targets).toBe('≥78');
    expect(NORMAL_HARD_S_RANKS['11'].items).toBe('≤14');
    expect(NORMAL_HARD_S_RANKS['12-1'].targets).toBe('≥75');
    expect(NORMAL_HARD_S_RANKS['12-2'].stageLabel).toContain('reported');
    expect(NORMAL_HARD_S_RANKS['12-2'].damage).toBe('≤50*');
    expect(NORMAL_HARD_S_RANKS['4'].items).toBe('≤3*');
    expect(NORMAL_HARD_S_RANKS['4'].normalHardNote).toContain('errors');
    expect(NORMAL_HARD_S_RANKS['6'].items).toBe('≤6');
  });

  it('covers the complete 46-entry PS2 Bestiary with unique IDs and spoiler-safe Ch. 12 spawns', () => {
    expect(BESTIARY_ENTRIES.length).toBe(46);
    expect(new Set(BESTIARY_ENTRIES.map((b) => b.id)).size).toBe(46);
    expect(new Set(BESTIARY_ENTRIES.map((b) => b.name)).size).toBe(46);
    for (const spawnName of ['Omega Leaf', 'Omega Bud']) {
      const entry = BESTIARY_ENTRIES.find((b) => b.name === spawnName);
      expect(entry?.spoilerAlias).toBeTruthy();
      expect(resolveSpoilerString(entry!.tactics, true)).not.toContain('Omega');
    }
  });
});

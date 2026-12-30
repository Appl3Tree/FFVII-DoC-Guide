import { describe, expect, it } from 'vitest';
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
});

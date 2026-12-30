import { describe, expect, it } from 'vitest';
import { computeProgressSnapshot, evaluateSecretGates } from '../src/lib/progressAndGate';
import type { TrackableItem } from '../src/data/trackables';

const SAMPLE: TrackableItem[] = [
  { id: 'stop-ch1', label: 'Ch. 1', category: 'walkthrough', chapterId: 'ch1', missable: false },
  { id: 'grep-01', label: 'G-Report #01', category: 'g-report', chapterId: 'ch8', missable: true },
  {
    id: 'em-01',
    label: 'Extra Mission #01',
    category: 'extra-mission',
    missable: false,
    editionOnly: 'na-pal-intl',
  },
];

describe('FFVII-DoC progressAndGate', () => {
  it('computes percentages and respects edition filtering', () => {
    const intl = computeProgressSnapshot(SAMPLE, { 'stop-ch1': true }, 'na-pal-intl');
    expect(intl.total).toBe(3);
    expect(intl.completed).toBe(1);
    expect(intl.secretsTotal).toBe(1);
    expect(intl.secretsRemaining).toBe(1);

    const jp = computeProgressSnapshot(SAMPLE, { 'stop-ch1': true }, 'jp-2006');
    expect(jp.total).toBe(2);
    expect(jp.percent).toBe(50);
  });

  it('evaluates G-Report secret ending gates accurately', () => {
    const res = evaluateSecretGates({ 'grep-01': true }, [
      { id: 'g1', label: 'G1', requiredIds: ['grep-01'] },
      { id: 'g2', label: 'G2', requiredIds: ['grep-02'] },
    ]);
    expect(res[0].satisfied).toBe(true);
    expect(res[1].satisfied).toBe(false);
  });
});

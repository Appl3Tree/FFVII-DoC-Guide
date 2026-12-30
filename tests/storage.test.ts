import { describe, expect, it } from 'vitest';
import {
  createDefaultState,
  MAX_NOTES_LENGTH,
  parseBackupJson,
  sanitizeGuideState,
  serializeBackupJson,
} from '../src/lib/storage';

const ALLOWED = new Set(['stop-ch1', 'grep-01', 'grep-02', 'grep-03', 'pk-ch3-model-gun']);

describe('FFVII-DoC storage & backup hardening', () => {
  it('round-trips valid backup JSON cleanly', () => {
    const base = createDefaultState();
    base.checked = { 'stop-ch1': true, 'grep-01': true };
    base.notes = 'Collected Model Gun in Ch. 3 under staircase!';
    const raw = serializeBackupJson(base);
    const parsed = parseBackupJson(raw, ALLOWED);
    expect(parsed.ok).toBe(true);
    if (parsed.ok) {
      expect(parsed.state.checked['stop-ch1']).toBe(true);
      expect(parsed.state.checked['grep-01']).toBe(true);
      expect(parsed.state.notes).toContain('Model Gun');
    }
  });

  it('rejects prototype pollution keys and strips unknown IDs', () => {
    const raw = JSON.stringify({
      version: 2,
      checked: {
        __proto__: true,
        constructor: true,
        'stop-ch1': true,
        'unknown-hack': true,
      },
      notes: 'safe',
      updatedAt: 1700000000000,
    });
    const parsed = parseBackupJson(raw, ALLOWED);
    expect(parsed.ok).toBe(true);
    if (parsed.ok) {
      expect(Object.keys(parsed.state.checked)).toEqual(['stop-ch1']);
      expect(Object.prototype.hasOwnProperty.call(parsed.state.checked, '__proto__')).toBe(false);
    }
  });

  it('rejects malformed or oversized JSON payloads', () => {
    expect(parseBackupJson('{bad json', ALLOWED).ok).toBe(false);
    expect(parseBackupJson('[]', ALLOWED).ok).toBe(false);
    const huge = JSON.stringify({ version: 2, notes: 'x'.repeat(600 * 1024) });
    expect(parseBackupJson(huge, ALLOWED).ok).toBe(false);
  });

  it('truncates notes to MAX_NOTES_LENGTH and enforces guideSlug match', () => {
    const s = sanitizeGuideState(
      {
        version: 2,
        guideSlug: 'ff7-doc',
        checked: { 'grep-01': true },
        notes: 'a'.repeat(MAX_NOTES_LENGTH + 200),
        updatedAt: 1700000000000,
      },
      ALLOWED,
    );
    expect(s).not.toBeNull();
    expect(s?.notes.length).toBe(MAX_NOTES_LENGTH);
    const wrongSlug = parseBackupJson(
      JSON.stringify({ guideSlug: 'wrong-slug', state: { schemaVersion: 2, checked: {} } }),
      ALLOWED,
    );
    expect(wrongSlug.ok).toBe(false);

    const nestedWrongSlug = parseBackupJson(
      JSON.stringify({ state: { guideSlug: 'ff7-remake', schemaVersion: 2, checked: {} } }),
      ALLOWED,
    );
    expect(nestedWrongSlug.ok).toBe(false);

    const malformedChecked = parseBackupJson(
      JSON.stringify({ guideSlug: 'ff7-doc', state: { schemaVersion: 2, checked: [] } }),
      ALLOWED,
    );
    expect(malformedChecked.ok).toBe(false);
  });
});

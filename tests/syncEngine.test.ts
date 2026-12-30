import { describe, expect, it } from 'vitest';
import { createDefaultState, MAX_NOTES_LENGTH } from '../src/lib/storage';
import { buildSyncConflict, mergeStates, statesDiffer } from '../src/lib/syncEngine';

describe('FFVII-DoC syncEngine', () => {
  it('reports identical states as non-differing', () => {
    const a = createDefaultState();
    a.checked = { 'grep-01': true };
    const b = createDefaultState();
    b.checked = { 'grep-01': true };
    expect(statesDiffer(a, b)).toBe(false);
  });

  it('detects disjoint checked items accurately', () => {
    const local = createDefaultState();
    local.checked = { 'grep-01': true, 'stop-ch1': true };
    const cloud = createDefaultState();
    cloud.checked = { 'grep-02': true, 'stop-ch1': true };
    expect(statesDiffer(local, cloud)).toBe(true);
    const conflict = buildSyncConflict(local, cloud);
    expect(conflict.onlyLocalIds).toEqual(['grep-01']);
    expect(conflict.onlyCloudIds).toEqual(['grep-02']);
  });

  it('merges states safely within UTF-8 bounds', () => {
    const local = createDefaultState();
    local.checked = { 'grep-01': true };
    local.notes = 'Local Cerberus note';
    const cloud = createDefaultState();
    cloud.checked = { 'grep-02': true };
    cloud.notes = 'Cloud Cerberus note';
    const merged = mergeStates(local, cloud);
    expect(merged.checked['grep-01']).toBe(true);
    expect(merged.checked['grep-02']).toBe(true);
    expect(merged.notes).toContain('Local Cerberus note');
    expect(merged.notes).toContain('Cloud Cerberus note');
    expect(merged.notes.length).toBeLessThanOrEqual(MAX_NOTES_LENGTH);
  });

  it('truncates multi-byte UTF-8 merged notes cleanly without broken surrogate pairs', () => {
    const local = createDefaultState();
    local.notes = '🔫'.repeat(8000);
    const cloud = createDefaultState();
    cloud.notes = '✦'.repeat(8000);
    const merged = mergeStates(local, cloud);
    expect(new TextEncoder().encode(merged.notes).length).toBeLessThanOrEqual(MAX_NOTES_LENGTH);
    const lastCode = merged.notes.charCodeAt(merged.notes.length - 1);
    expect(lastCode < 0xd800 || lastCode > 0xdbff).toBe(true);
  });
});

import { describe, expect, it } from 'vitest';
import {
  buildCrossAppSyncUrl,
  extractSyncCodeFromHash,
  generateFamilySyncCode,
  isPristineDefaultState,
  isValidSyncCode,
  mergePersistedStates
} from '../utils/cloudSync';
import { createDefaultProfile, DEFAULT_SETTINGS, toggleUnitSkipped, type PersistedState } from '../utils/storage';

describe('Meow Math Cloud Sync Bidirectional Merge', () => {
  it('generates valid family sync codes', () => {
    const code = generateFamilySyncCode();
    expect(code).toMatch(/^MATH-[A-Z2-9]{4}-[A-Z2-9]{4}$/);
    expect(isValidSyncCode(code)).toBe(true);
    expect(isValidSyncCode('123')).toBe(false);
  });

  it('replaces pristine local install cleanly with remote state', () => {
    const localP = createDefaultProfile('小喵', '🐱', '2A');
    const local: PersistedState = { profiles: [localP], activeProfileId: localP.id, settings: { ...DEFAULT_SETTINGS } };
    expect(isPristineDefaultState(local)).toBe(true);

    const remoteP = {
      ...createDefaultProfile('大宝', '🐼', '5A'),
      stars: 28,
      stageProgress: { '5A-u1:practice': { completed: true, bestStars: 3, attempts: 1, lastPlayed: 1000 } }
    };
    const remote: PersistedState = {
      profiles: [remoteP],
      activeProfileId: remoteP.id,
      settings: { ...DEFAULT_SETTINGS, parentMode: true }
    };

    const merged = mergePersistedStates(local, remote, 'remote');
    expect(merged.profiles).toHaveLength(1);
    expect(merged.profiles[0].name).toBe('大宝');
    expect(merged.profiles[0].activeBookId).toBe('5A');
    expect(merged.profiles[0].stars).toBe(28);
  });

  it('merges stage progress, stars, treasures, mistakes, and skippedUnits without losing work', () => {
    const base = createDefaultProfile('乐乐', '🐱', '4A');
    const localP = toggleUnitSkipped(
      {
        ...base,
        stars: 12,
        unlockedTreasures: ['tr-abacus', 'tr-ruler'],
        stageProgress: {
          '4A-u1:practice': { completed: true, bestStars: 2, attempts: 1, lastPlayed: 100 },
          '4A-u2:practice': { completed: true, bestStars: 3, attempts: 1, lastPlayed: 200 }
        },
        skippedUnits: []
      },
      '4A-u1'
    );
    localP.skippedUnitsUpdatedAt = '2026-12-17T10:00:00.000Z';

    const remoteP = {
      ...base,
      stars: 15,
      unlockedTreasures: ['tr-abacus', 'tr-star-crown'],
      stageProgress: {
        '4A-u1:practice': { completed: true, bestStars: 3, attempts: 2, lastPlayed: 300 },
        '4A-u3:challenge': { completed: true, bestStars: 2, attempts: 1, lastPlayed: 400 }
      },
      skippedUnits: ['4A-u1', '4A-u4'],
      skippedUnitsUpdatedAt: '2026-12-17T12:00:00.000Z'
    };

    const merged = mergePersistedStates(
      { profiles: [localP], activeProfileId: localP.id, settings: { ...DEFAULT_SETTINGS } },
      { profiles: [remoteP], activeProfileId: remoteP.id, settings: { ...DEFAULT_SETTINGS } },
      'local'
    );

    const p = merged.profiles[0];
    expect(p.stars).toBe(15);
    expect(p.unlockedTreasures).toEqual(expect.arrayContaining(['tr-abacus', 'tr-ruler', 'tr-star-crown']));
    expect(p.stageProgress['4A-u1:practice'].bestStars).toBe(3);
    expect(p.stageProgress['4A-u2:practice'].bestStars).toBe(3);
    expect(p.stageProgress['4A-u3:challenge'].bestStars).toBe(2);
    // Newer skippedUnits timestamp from remote wins cleanly
    expect(p.skippedUnits).toEqual(['4A-u1', '4A-u4']);
  });

  it('builds and parses cross-app #sync hash safely', () => {
    expect(buildCrossAppSyncUrl('https://meow.thebesttools.net', 'MEOW-7K9M-2P4X')).toBe(
      'https://meow.thebesttools.net/#sync=MEOW-7K9M-2P4X'
    );
    expect(buildCrossAppSyncUrl('https://meow.thebesttools.net', null)).toBe('https://meow.thebesttools.net');
    expect(extractSyncCodeFromHash('#sync=meow-7k9m-2p4x')).toBe('MEOW-7K9M-2P4X');
    expect(extractSyncCodeFromHash('#sync=123')).toBeNull();
    expect(extractSyncCodeFromHash('')).toBeNull();
  });
});

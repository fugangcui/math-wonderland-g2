import type { AppSettings, ChildProfile, MathBookId, MistakeRecord } from '../types';

const STORAGE_KEY = 'math_wonderland_g2_state_v1';

const VALID_BOOK_IDS: Set<MathBookId> = new Set([
  '2A',
  '2B',
  '3A',
  '3B',
  '4A',
  '4B',
  '5A',
  '5B',
  '6A',
  '6B'
]);

export interface PersistedState {
  profiles: ChildProfile[];
  activeProfileId: string;
  settings: AppSettings;
}

export function getTodayStr(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function clampDailyCount(n: number): number {
  if (!Number.isFinite(n)) return 5;
  return Math.max(0, Math.min(20, Math.round(n)));
}

export function clampStageCount(n: number): number {
  if (!Number.isFinite(n)) return 5;
  return Math.max(3, Math.min(12, Math.round(n)));
}

export function createDefaultProfile(
  name = '小喵',
  avatar = '🐱',
  activeBookId: MathBookId = '2A',
  favoriteCatId = 'orange-kitten'
): ChildProfile {
  return {
    id: `child-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    name,
    avatar,
    favoriteCatId,
    activeBookId,
    dailyQuestionCount: 5,
    stageQuestionCount: 5,
    skippedUnits: [],
    createdAt: Date.now(),
    stars: 0,
    streakDays: 1,
    lastActiveDate: getTodayStr(),
    dailyCompletedDate: null,
    unlockedTreasures: ['tr-abacus'],
    stageProgress: {},
    unitStats: {},
    mistakes: []
  };
}

export function normalizeProfile(p: ChildProfile): ChildProfile {
  const safeBook: MathBookId =
    p.activeBookId && VALID_BOOK_IDS.has(p.activeBookId) ? p.activeBookId : '2A';
  return {
    ...p,
    favoriteCatId: p.favoriteCatId || 'orange-kitten',
    activeBookId: safeBook,
    dailyQuestionCount: clampDailyCount(p.dailyQuestionCount ?? 5),
    stageQuestionCount: clampStageCount(p.stageQuestionCount ?? 5),
    skippedUnits: Array.isArray(p.skippedUnits) ? p.skippedUnits : [],
    unlockedTreasures: Array.isArray(p.unlockedTreasures) ? p.unlockedTreasures : ['tr-abacus'],
    stageProgress: p.stageProgress ?? {},
    unitStats: p.unitStats ?? {},
    mistakes: Array.isArray(p.mistakes) ? p.mistakes : []
  };
}

export const DEFAULT_SETTINGS: AppSettings = {
  soundEnabled: true,
  autoSpeak: false,
  autoSpeakMigratedV2: true,
  parentMode: false,
  eyeCareMinutes: 20
};

export function loadAppState(): PersistedState {
  if (typeof window === 'undefined') {
    const p = createDefaultProfile();
    return { profiles: [p], activeProfileId: p.id, settings: { ...DEFAULT_SETTINGS } };
  }
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      const p = createDefaultProfile();
      return { profiles: [p], activeProfileId: p.id, settings: { ...DEFAULT_SETTINGS } };
    }
    const parsed = JSON.parse(raw) as Partial<PersistedState>;
    const rawProfiles =
      Array.isArray(parsed.profiles) && parsed.profiles.length > 0
        ? parsed.profiles
        : [createDefaultProfile()];
    const profiles = rawProfiles.map(normalizeProfile);
    const activeProfileId =
      parsed.activeProfileId && profiles.some((p) => p.id === parsed.activeProfileId)
        ? parsed.activeProfileId
        : profiles[0].id;
    const rawSettings: Partial<AppSettings> = parsed.settings ?? {};
    const settings: AppSettings = { ...DEFAULT_SETTINGS, ...rawSettings };
    if (!rawSettings.autoSpeakMigratedV2) {
      // Default to silent until user explicitly taps audio or opts in
      settings.autoSpeak = false;
      settings.autoSpeakMigratedV2 = true;
    }
    return { profiles, activeProfileId, settings };
  } catch {
    const p = createDefaultProfile();
    return { profiles: [p], activeProfileId: p.id, settings: { ...DEFAULT_SETTINGS } };
  }
}

export function saveAppState(state: PersistedState) {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // ignore storage quota errors
  }
}

export function toggleUnitSkipped(profile: ChildProfile, unitId: string): ChildProfile {
  const prev = profile.skippedUnits ?? [];
  const exists = prev.includes(unitId);
  const next = exists ? prev.filter((id) => id !== unitId) : [...prev, unitId];
  return {
    ...profile,
    skippedUnits: next,
    skippedUnitsUpdatedAt: new Date().toISOString()
  };
}

export function recordMistake(
  profile: ChildProfile,
  mistake: Omit<MistakeRecord, 'id' | 'timestamp' | 'resolved'>
): ChildProfile {
  const existingIdx = profile.mistakes.findIndex((m) => m.prompt === mistake.prompt && !m.resolved);
  const nextMistake: MistakeRecord = {
    ...mistake,
    id: `m-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    timestamp: Date.now(),
    resolved: false
  };
  const nextList = [...profile.mistakes];
  if (existingIdx >= 0) {
    nextList[existingIdx] = nextMistake;
  } else {
    nextList.unshift(nextMistake);
  }
  return {
    ...profile,
    mistakes: nextList.slice(0, 60)
  };
}

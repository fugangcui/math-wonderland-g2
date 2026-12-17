import type { AppSettings, ChildProfile, MistakeRecord } from '../types';

const STORAGE_KEY = 'math_wonderland_g2_state_v1';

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

export function createDefaultProfile(name = '小小探险家', avatar = '🦊'): ChildProfile {
  return {
    id: `child-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    name,
    avatar,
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

export const DEFAULT_SETTINGS: AppSettings = {
  soundEnabled: true,
  autoSpeak: false,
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
    const profiles = Array.isArray(parsed.profiles) && parsed.profiles.length > 0 ? parsed.profiles : [createDefaultProfile()];
    const activeProfileId =
      parsed.activeProfileId && profiles.some((p) => p.id === parsed.activeProfileId)
        ? parsed.activeProfileId
        : profiles[0].id;
    const settings: AppSettings = { ...DEFAULT_SETTINGS, ...(parsed.settings ?? {}) };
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

export function recordMistake(profile: ChildProfile, mistake: Omit<MistakeRecord, 'id' | 'timestamp' | 'resolved'>): ChildProfile {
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

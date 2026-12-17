import type { ChildProfile, MistakeRecord, StageProgress } from '../types';
import { normalizeProfile, type PersistedState } from './storage';

export const DEFAULT_SYNC_API_URL =
  import.meta.env.VITE_SYNC_API_URL ||
  (typeof window !== 'undefined' && window.location.hostname === 'math.thebesttools.net'
    ? window.location.origin
    : 'https://math.thebesttools.net');

const SYNC_CONFIG_KEY = 'meow_math_sync_config_v1';

export interface CloudSyncConfig {
  syncCode: string;
  cloudVersion: number;
  lastSyncedAt: string | null;
}

export type CloudSyncStatus = 'disconnected' | 'syncing' | 'synced' | 'offline' | 'error';

export function loadSyncConfig(): CloudSyncConfig | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(SYNC_CONFIG_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<CloudSyncConfig>;
    if (!parsed.syncCode || typeof parsed.syncCode !== 'string') return null;
    return {
      syncCode: parsed.syncCode,
      cloudVersion: typeof parsed.cloudVersion === 'number' ? parsed.cloudVersion : 0,
      lastSyncedAt: typeof parsed.lastSyncedAt === 'string' ? parsed.lastSyncedAt : null
    };
  } catch {
    return null;
  }
}

export function saveSyncConfig(config: CloudSyncConfig | null) {
  if (typeof window === 'undefined') return;
  try {
    if (!config) {
      window.localStorage.removeItem(SYNC_CONFIG_KEY);
    } else {
      window.localStorage.setItem(SYNC_CONFIG_KEY, JSON.stringify(config));
    }
  } catch {
    // ignore
  }
}

export function normalizeSyncCodeInput(raw: string): string {
  return raw.trim().toUpperCase().replace(/\s+/g, '');
}

export function isValidSyncCode(code: string): boolean {
  const c = normalizeSyncCodeInput(code);
  return c.length >= 6 && c.length <= 48 && /^[A-Z0-9_-]+$/.test(c);
}

/**
 * Safely extract `#sync=CODE` from a URL hash (fragment never leaves browser to server logs).
 */
export function extractSyncCodeFromHash(hash: string): string | null {
  if (!hash) return null;
  const cleanedHash = hash.replace(/^#/, '');
  const params = new URLSearchParams(cleanedHash);
  const raw = params.get('sync');
  if (!raw) return null;
  const normalized = normalizeSyncCodeInput(raw);
  return isValidSyncCode(normalized) ? normalized : null;
}

export function buildCrossAppSyncUrl(targetOrigin: string, syncCode?: string | null): string {
  const base = targetOrigin.replace(/\/+$/, '');
  if (!syncCode) return base;
  const cleaned = normalizeSyncCodeInput(syncCode);
  return isValidSyncCode(cleaned) ? `${base}/#sync=${encodeURIComponent(cleaned)}` : base;
}

const CODE_CHARS = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';

export function generateFamilySyncCode(): string {
  const bytes = new Uint8Array(8);
  if (typeof crypto !== 'undefined' && crypto.getRandomValues) {
    crypto.getRandomValues(bytes);
  } else {
    for (let i = 0; i < bytes.length; i++) bytes[i] = Math.floor(Math.random() * 256);
  }
  const part1 = Array.from(bytes.slice(0, 4))
    .map((b) => CODE_CHARS[b % CODE_CHARS.length])
    .join('');
  const part2 = Array.from(bytes.slice(4, 8))
    .map((b) => CODE_CHARS[b % CODE_CHARS.length])
    .join('');
  return `MATH-${part1}-${part2}`;
}

/**
 * Detect untouched default state so a new phone/iPad joining an existing sync code
 * adopts cloud profiles cleanly instead of duplicating an empty profile.
 */
export function isPristineDefaultState(state: PersistedState): boolean {
  if (state.profiles.length !== 1) return false;
  const p = state.profiles[0];
  return (
    Object.keys(p.stageProgress ?? {}).length === 0 &&
    Object.keys(p.unitStats ?? {}).length === 0 &&
    (p.mistakes?.length ?? 0) === 0 &&
    (p.skippedUnits?.length ?? 0) === 0 &&
    p.stars === 0
  );
}

function mergeStageProgress(
  local: Record<string, StageProgress>,
  remote: Record<string, StageProgress>
): Record<string, StageProgress> {
  const out: Record<string, StageProgress> = {};
  const keys = new Set([...Object.keys(local), ...Object.keys(remote)]);
  for (const k of keys) {
    const l = local[k];
    const r = remote[k];
    if (l && r) {
      out[k] = {
        completed: l.completed || r.completed,
        bestStars: Math.max(l.bestStars, r.bestStars),
        attempts: Math.max(l.attempts, r.attempts),
        lastPlayed: Math.max(l.lastPlayed, r.lastPlayed)
      };
    } else {
      out[k] = (l ?? r)!;
    }
  }
  return out;
}

function mergeUnitStats(
  local: Record<string, { correct: number; total: number; independent: number }>,
  remote: Record<string, { correct: number; total: number; independent: number }>
): Record<string, { correct: number; total: number; independent: number }> {
  const out: Record<string, { correct: number; total: number; independent: number }> = {};
  const keys = new Set([...Object.keys(local), ...Object.keys(remote)]);
  for (const k of keys) {
    const l = local[k];
    const r = remote[k];
    if (l && r) {
      const total = Math.max(l.total, r.total);
      const correct = Math.min(total, Math.max(l.correct, r.correct));
      const independent = Math.min(correct, Math.max(l.independent, r.independent));
      out[k] = { correct, total, independent };
    } else {
      out[k] = (l ?? r)!;
    }
  }
  return out;
}

function mergeMistakes(local: MistakeRecord[], remote: MistakeRecord[]): MistakeRecord[] {
  const byKey = new Map<string, MistakeRecord>();
  for (const item of [...remote, ...local]) {
    const key = item.id || `${item.unitId}|${item.prompt}`;
    const prev = byKey.get(key);
    if (!prev) {
      byKey.set(key, item);
    } else {
      byKey.set(key, {
        ...(item.timestamp >= prev.timestamp ? item : prev),
        resolved: prev.resolved || item.resolved
      });
    }
  }
  return Array.from(byKey.values())
    .sort((a, b) => b.timestamp - a.timestamp)
    .slice(0, 60);
}

function mergeProfile(
  rawLocal: ChildProfile,
  rawRemote: ChildProfile,
  prefer: 'local' | 'remote'
): ChildProfile {
  const local = normalizeProfile(rawLocal);
  const remote = normalizeProfile(rawRemote);
  const base = prefer === 'local' ? local : remote;

  const localSkipAt = local.skippedUnitsUpdatedAt ?? '';
  const remoteSkipAt = remote.skippedUnitsUpdatedAt ?? '';
  let skippedUnits: string[];
  let skippedUnitsUpdatedAt: string | undefined;
  if (localSkipAt !== remoteSkipAt) {
    const localNewer = localSkipAt > remoteSkipAt;
    skippedUnits = localNewer ? (local.skippedUnits ?? []) : (remote.skippedUnits ?? []);
    skippedUnitsUpdatedAt = localNewer ? local.skippedUnitsUpdatedAt : remote.skippedUnitsUpdatedAt;
  } else {
    skippedUnits = prefer === 'local' ? (local.skippedUnits ?? []) : (remote.skippedUnits ?? []);
    skippedUnitsUpdatedAt = prefer === 'local' ? local.skippedUnitsUpdatedAt : remote.skippedUnitsUpdatedAt;
  }

  const dailyDates = [local.dailyCompletedDate, remote.dailyCompletedDate].filter(Boolean) as string[];
  const dailyCompletedDate = dailyDates.length ? dailyDates.sort()[dailyDates.length - 1] : null;

  return normalizeProfile({
    ...base,
    stars: Math.max(local.stars, remote.stars),
    streakDays: Math.max(local.streakDays, remote.streakDays),
    lastActiveDate: local.lastActiveDate >= remote.lastActiveDate ? local.lastActiveDate : remote.lastActiveDate,
    dailyCompletedDate,
    unlockedTreasures: Array.from(new Set([...local.unlockedTreasures, ...remote.unlockedTreasures])),
    stageProgress: mergeStageProgress(local.stageProgress, remote.stageProgress),
    unitStats: mergeUnitStats(local.unitStats, remote.unitStats),
    mistakes: mergeMistakes(local.mistakes, remote.mistakes),
    skippedUnits,
    ...(skippedUnitsUpdatedAt ? { skippedUnitsUpdatedAt } : {})
  });
}

export function mergePersistedStates(
  local: PersistedState,
  remote: PersistedState,
  prefer: 'local' | 'remote' = 'remote'
): PersistedState {
  const normRemote: PersistedState = {
    ...remote,
    profiles: remote.profiles.map(normalizeProfile)
  };
  const normLocal: PersistedState = {
    ...local,
    profiles: local.profiles.map(normalizeProfile)
  };

  if (isPristineDefaultState(normLocal) && prefer === 'remote') return normRemote;
  if (isPristineDefaultState(normRemote) && prefer === 'local') return normLocal;
  if (isPristineDefaultState(normLocal) && !isPristineDefaultState(normRemote)) return normRemote;
  if (isPristineDefaultState(normRemote) && !isPristineDefaultState(normLocal)) return normLocal;

  const byId = new Map<string, ChildProfile>();
  const order: string[] = [];

  const firstList = prefer === 'remote' ? normRemote.profiles : normLocal.profiles;
  const secondList = prefer === 'remote' ? normLocal.profiles : normRemote.profiles;

  for (const p of firstList) {
    byId.set(p.id, p);
    order.push(p.id);
  }
  for (const p of secondList) {
    const existing = byId.get(p.id);
    if (existing) {
      byId.set(
        p.id,
        prefer === 'remote' ? mergeProfile(p, existing, 'remote') : mergeProfile(existing, p, 'local')
      );
    } else {
      byId.set(p.id, p);
      order.push(p.id);
    }
  }

  const mergedProfiles = order.map((id) => byId.get(id)!);
  const preferredActive = prefer === 'remote' ? normRemote.activeProfileId : normLocal.activeProfileId;
  const activeProfileId = mergedProfiles.some((p) => p.id === preferredActive)
    ? preferredActive
    : mergedProfiles[0].id;

  return {
    profiles: mergedProfiles,
    activeProfileId,
    settings:
      prefer === 'remote'
        ? { ...normLocal.settings, ...normRemote.settings }
        : { ...normRemote.settings, ...normLocal.settings }
  };
}

export interface PullResult {
  exists: boolean;
  version: number;
  updatedAt?: string;
  state?: PersistedState;
}

export async function pullCloudState(syncCode: string, apiBase = DEFAULT_SYNC_API_URL): Promise<PullResult> {
  const res = await fetch(`${apiBase}/api/sync`, {
    method: 'GET',
    headers: {
      'X-Sync-Code': normalizeSyncCodeInput(syncCode)
    }
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({ error: `HTTP ${res.status}` }));
    throw new Error((err as { error?: string }).error || `云端拉取失败 (${res.status})`);
  }
  return (await res.json()) as PullResult;
}

export type PushResult =
  | { ok: true; conflict?: false; version: number; updatedAt: string }
  | { ok?: false; conflict: true; version: number; updatedAt: string; state: PersistedState };

export async function pushCloudState(
  syncCode: string,
  state: PersistedState,
  baseVersion?: number,
  apiBase = DEFAULT_SYNC_API_URL
): Promise<PushResult> {
  const res = await fetch(`${apiBase}/api/sync`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      'X-Sync-Code': normalizeSyncCodeInput(syncCode)
    },
    body: JSON.stringify({ state, baseVersion })
  });

  const data = (await res.json().catch(() => ({}))) as Record<string, unknown>;
  if (res.status === 409 && data.conflict && data.state) {
    return {
      conflict: true,
      version: Number(data.version ?? 0),
      updatedAt: String(data.updatedAt ?? new Date().toISOString()),
      state: data.state as PersistedState
    };
  }
  if (!res.ok) {
    throw new Error(String(data.error || `云端保存失败 (${res.status})`));
  }
  return {
    ok: true,
    version: Number(data.version ?? 1),
    updatedAt: String(data.updatedAt ?? new Date().toISOString())
  };
}

export async function pushWithSmartMerge(
  syncCode: string,
  localState: PersistedState,
  baseVersion?: number,
  apiBase = DEFAULT_SYNC_API_URL
): Promise<{ state: PersistedState; version: number; updatedAt: string; merged: boolean }> {
  const firstTry = await pushCloudState(syncCode, localState, baseVersion, apiBase);
  if (!firstTry.conflict) {
    return {
      state: localState,
      version: firstTry.version,
      updatedAt: firstTry.updatedAt,
      merged: false
    };
  }

  const mergedState = mergePersistedStates(localState, firstTry.state, 'local');
  const secondTry = await pushCloudState(syncCode, mergedState, firstTry.version, apiBase);
  if (secondTry.conflict) {
    const finalMerged = mergePersistedStates(mergedState, secondTry.state, 'local');
    const finalTry = await pushCloudState(syncCode, finalMerged, secondTry.version, apiBase);
    if (finalTry.conflict) {
      throw new Error('多设备同时写入冲突，请稍后点“立即同步”重试');
    }
    return {
      state: finalMerged,
      version: finalTry.version,
      updatedAt: finalTry.updatedAt,
      merged: true
    };
  }

  return {
    state: mergedState,
    version: secondTry.version,
    updatedAt: secondTry.updatedAt,
    merged: true
  };
}

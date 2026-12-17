interface D1PreparedStatement {
  bind(...values: unknown[]): D1PreparedStatement;
  first<T = unknown>(): Promise<T | null>;
  run(): Promise<{ success: boolean; meta?: { changes?: number } }>;
}

interface D1Database {
  prepare(query: string): D1PreparedStatement;
}

interface Fetcher {
  fetch(request: Request): Promise<Response>;
}

export interface Env {
  DB: D1Database;
  ASSETS?: Fetcher;
}

interface SyncRow {
  sync_key_hash: string;
  state_json: string;
  version: number;
  updated_at: string;
  created_at: string;
}

const MAX_PAYLOAD_BYTES = 512 * 1024; // 512 KB cap per family state

const ALLOWED_ORIGINS = new Set([
  'https://math.thebesttools.net',
  'https://fugangcui.github.io',
  'http://localhost:5178',
  'http://127.0.0.1:5178',
  'http://localhost:4173',
  'http://127.0.0.1:4173'
]);

function corsHeaders(request: Request): Headers {
  const headers = new Headers();
  const origin = request.headers.get('Origin') ?? '';
  if (ALLOWED_ORIGINS.has(origin)) {
    headers.set('Access-Control-Allow-Origin', origin);
    headers.set('Vary', 'Origin');
  } else if (!origin) {
    headers.set('Access-Control-Allow-Origin', '*');
  }
  headers.set('Access-Control-Allow-Methods', 'GET, PUT, OPTIONS');
  headers.set('Access-Control-Allow-Headers', 'Content-Type, X-Sync-Code');
  headers.set('Access-Control-Max-Age', '86400');
  return headers;
}

function jsonResponse(request: Request, data: unknown, status = 200): Response {
  const headers = corsHeaders(request);
  headers.set('Content-Type', 'application/json; charset=utf-8');
  headers.set('Cache-Control', 'no-store');
  return new Response(JSON.stringify(data), { status, headers });
}

function normalizeSyncCode(raw: string | null): string | null {
  if (!raw) return null;
  const cleaned = raw.trim().toUpperCase().replace(/\s+/g, '');
  if (cleaned.length < 6 || cleaned.length > 48) return null;
  if (!/^[A-Z0-9_-]+$/.test(cleaned)) return null;
  return cleaned;
}

async function hashSyncCode(code: string): Promise<string> {
  const encoded = new TextEncoder().encode(`meow-math-v1:${code}`);
  const buf = await crypto.subtle.digest('SHA-256', encoded);
  return Array.from(new Uint8Array(buf))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

function isValidPersistedState(state: unknown): state is { profiles: unknown[]; activeProfileId: string } {
  if (!state || typeof state !== 'object') return false;
  const obj = state as Record<string, unknown>;
  return Array.isArray(obj.profiles) && obj.profiles.length > 0 && typeof obj.activeProfileId === 'string';
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    if (request.method === 'OPTIONS') {
      return new Response(null, { status: 204, headers: corsHeaders(request) });
    }

    const url = new URL(request.url);

    if (url.pathname === '/health' && request.method === 'GET') {
      return jsonResponse(request, {
        ok: true,
        service: 'meow-math',
        region: 'APAC-D1',
        features: ['sync-d1', 'static-assets'],
        timestamp: new Date().toISOString()
      });
    }

    if (url.pathname !== '/api/sync') {
      if (env.ASSETS) {
        return env.ASSETS.fetch(request);
      }
      return jsonResponse(request, { error: 'Not found' }, 404);
    }

    const syncCode = normalizeSyncCode(request.headers.get('X-Sync-Code'));
    if (!syncCode) {
      return jsonResponse(
        request,
        { error: '同步码格式不正确（请使用 6~48 位字母、数字或短横线）' },
        400
      );
    }

    const keyHash = await hashSyncCode(syncCode);

    if (request.method === 'GET') {
      const row = await env.DB.prepare(
        'SELECT sync_key_hash, state_json, version, updated_at, created_at FROM family_sync_states WHERE sync_key_hash = ?'
      )
        .bind(keyHash)
        .first<SyncRow>();

      if (!row) {
        return jsonResponse(request, { exists: false, version: 0 });
      }

      try {
        const state = JSON.parse(row.state_json);
        return jsonResponse(request, {
          exists: true,
          version: row.version,
          updatedAt: row.updated_at,
          state
        });
      } catch {
        return jsonResponse(request, { error: 'Cloud state corrupted' }, 500);
      }
    }

    if (request.method === 'PUT') {
      const rawText = await request.text();
      if (new TextEncoder().encode(rawText).byteLength > MAX_PAYLOAD_BYTES) {
        return jsonResponse(request, { error: '数据体积超出 512KB 上限' }, 413);
      }

      let body: { state?: unknown; baseVersion?: number };
      try {
        body = JSON.parse(rawText);
      } catch {
        return jsonResponse(request, { error: '无效的 JSON 请求体' }, 400);
      }

      if (!isValidPersistedState(body.state)) {
        return jsonResponse(request, { error: '无效的学习进度数据结构' }, 400);
      }

      const now = new Date().toISOString();
      const stateJson = JSON.stringify(body.state);
      const baseVersion = typeof body.baseVersion === 'number' ? body.baseVersion : undefined;

      const existing = await env.DB.prepare(
        'SELECT sync_key_hash, state_json, version, updated_at, created_at FROM family_sync_states WHERE sync_key_hash = ?'
      )
        .bind(keyHash)
        .first<SyncRow>();

      if (!existing) {
        await env.DB.prepare(
          'INSERT INTO family_sync_states (sync_key_hash, state_json, version, updated_at, created_at) VALUES (?, ?, 1, ?, ?)'
        )
          .bind(keyHash, stateJson, now, now)
          .run();

        return jsonResponse(request, {
          ok: true,
          version: 1,
          updatedAt: now
        });
      }

      if (baseVersion !== undefined && existing.version > baseVersion) {
        let remoteState: unknown = null;
        try {
          remoteState = JSON.parse(existing.state_json);
        } catch {
          remoteState = null;
        }
        return jsonResponse(
          request,
          {
            conflict: true,
            version: existing.version,
            updatedAt: existing.updated_at,
            state: remoteState
          },
          409
        );
      }

      const nextVersion = existing.version + 1;
      const updateRes = await env.DB.prepare(
        'UPDATE family_sync_states SET state_json = ?, version = ?, updated_at = ? WHERE sync_key_hash = ? AND version = ?'
      )
        .bind(stateJson, nextVersion, now, keyHash, existing.version)
        .run();

      if ((updateRes.meta?.changes ?? 0) === 0) {
        const latest = await env.DB.prepare(
          'SELECT state_json, version, updated_at FROM family_sync_states WHERE sync_key_hash = ?'
        )
          .bind(keyHash)
          .first<{ state_json: string; version: number; updated_at: string }>();
        return jsonResponse(
          request,
          {
            conflict: true,
            version: latest?.version ?? existing.version,
            updatedAt: latest?.updated_at ?? existing.updated_at,
            state: latest ? JSON.parse(latest.state_json) : null
          },
          409
        );
      }

      return jsonResponse(request, {
        ok: true,
        version: nextVersion,
        updatedAt: now
      });
    }

    return jsonResponse(request, { error: 'Method not allowed' }, 405);
  }
};

CREATE TABLE IF NOT EXISTS family_sync_states (
  sync_key_hash TEXT PRIMARY KEY,
  state_json TEXT NOT NULL,
  version INTEGER NOT NULL DEFAULT 1,
  updated_at TEXT NOT NULL,
  created_at TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_family_sync_updated_at
  ON family_sync_states (updated_at);

CREATE TABLE sync_runs (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  requested_by TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'pending',
  token TEXT,
  summary TEXT NOT NULL DEFAULT '',
  detail TEXT,
  version_label TEXT,
  pulled_sha TEXT,
  created_at INTEGER NOT NULL,
  updated_at INTEGER NOT NULL,
  completed_at INTEGER
);

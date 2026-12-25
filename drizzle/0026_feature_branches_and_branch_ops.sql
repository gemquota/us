CREATE TABLE feature_branches (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  repo TEXT NOT NULL,
  base_ref TEXT NOT NULL DEFAULT 'main',
  base_sha TEXT,
  purpose TEXT NOT NULL DEFAULT '',
  status TEXT NOT NULL DEFAULT 'planned',
  owner TEXT NOT NULL,
  notes TEXT NOT NULL DEFAULT '',
  linked_sync_run_ids TEXT NOT NULL DEFAULT '[]',
  created_by TEXT NOT NULL,
  created_at INTEGER NOT NULL,
  updated_at INTEGER NOT NULL,
  archived_at INTEGER
);
--> statement-breakpoint
CREATE TABLE branch_ops (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  branch_id INTEGER,
  kind TEXT NOT NULL,
  repo TEXT NOT NULL,
  branch_name TEXT NOT NULL,
  base_ref TEXT,
  target_ref TEXT,
  status TEXT NOT NULL DEFAULT 'queued',
  token TEXT,
  requested_by TEXT NOT NULL,
  summary TEXT NOT NULL DEFAULT '',
  detail TEXT,
  evidence_sha TEXT,
  created_at INTEGER NOT NULL,
  updated_at INTEGER NOT NULL,
  completed_at INTEGER
);

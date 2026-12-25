CREATE TABLE therapy_presence (
  person TEXT PRIMARY KEY,
  last_seen INTEGER NOT NULL,
  consent INTEGER NOT NULL DEFAULT 0,
  updated_at INTEGER NOT NULL
);
--> statement-breakpoint
CREATE TABLE therapy_sessions (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  status TEXT NOT NULL DEFAULT 'active',
  started_by TEXT NOT NULL,
  mediator_for_message_id INTEGER,
  started_at INTEGER NOT NULL,
  ended_at INTEGER
);
--> statement-breakpoint
CREATE TABLE therapy_messages (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  scope TEXT NOT NULL,
  session_id INTEGER,
  author TEXT NOT NULL,
  owner TEXT,
  body TEXT NOT NULL,
  created_at INTEGER NOT NULL
);

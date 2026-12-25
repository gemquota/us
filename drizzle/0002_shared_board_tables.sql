DROP TABLE entries;
--> statement-breakpoint
DROP TABLE entry_details;
--> statement-breakpoint
CREATE TABLE board_state (
  id INTEGER PRIMARY KEY,
  turn_person TEXT NOT NULL,
  prompt TEXT NOT NULL,
  turn_since INTEGER NOT NULL
);
--> statement-breakpoint
CREATE TABLE pieces (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  person TEXT NOT NULL,
  kind TEXT NOT NULL,
  title TEXT,
  body TEXT,
  link TEXT,
  blob_key TEXT,
  tune_notes TEXT,
  prompt TEXT,
  created_at INTEGER NOT NULL
);
--> statement-breakpoint
CREATE TABLE notices (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  person TEXT NOT NULL,
  category TEXT NOT NULL,
  text TEXT NOT NULL,
  done INTEGER NOT NULL DEFAULT 0,
  done_by TEXT,
  created_at INTEGER NOT NULL
);

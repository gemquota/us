CREATE TABLE draft_history (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  person TEXT NOT NULL,
  data TEXT NOT NULL,
  created_at INTEGER NOT NULL
);
--> statement-breakpoint
INSERT INTO draft_history (person, data, created_at)
SELECT person, data, updated_at FROM drafts;

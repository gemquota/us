CREATE TABLE bonus_projects (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  person TEXT NOT NULL,
  kind TEXT NOT NULL,
  title TEXT,
  body TEXT,
  link TEXT,
  blob_key TEXT,
  tune_notes TEXT,
  tune_tempo INTEGER,
  tune_durations TEXT,
  tune_bars INTEGER,
  tune_beats_per_bar INTEGER,
  animation_frames TEXT,
  animation_fps INTEGER,
  card_data TEXT,
  collage_data TEXT,
  book_data TEXT,
  love_delta INTEGER NOT NULL DEFAULT 0,
  love_reason TEXT NOT NULL DEFAULT '',
  created_at INTEGER NOT NULL
);
--> statement-breakpoint
CREATE TABLE love_meter_alerts (
  id INTEGER PRIMARY KEY,
  sos_active INTEGER NOT NULL DEFAULT 0,
  celebration_active INTEGER NOT NULL DEFAULT 0,
  last_sos_at INTEGER,
  last_celebration_at INTEGER,
  updated_at INTEGER NOT NULL
);

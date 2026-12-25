ALTER TABLE pieces ADD COLUMN animation_frames TEXT;
--> statement-breakpoint
ALTER TABLE pieces ADD COLUMN animation_fps INTEGER;
--> statement-breakpoint
ALTER TABLE pieces ADD COLUMN card_data TEXT;
--> statement-breakpoint
CREATE TABLE space_settings (
  id INTEGER PRIMARY KEY,
  tagline TEXT NOT NULL DEFAULT 'Take turns. Say it your way.',
  accent TEXT NOT NULL DEFAULT 'pink',
  pattern TEXT NOT NULL DEFAULT 'glow',
  pieces_title TEXT NOT NULL DEFAULT 'Our pieces',
  notices_title TEXT NOT NULL DEFAULT 'Notice board',
  tools_title TEXT NOT NULL DEFAULT 'Tools',
  updated_by TEXT,
  updated_at INTEGER NOT NULL
);
--> statement-breakpoint
CREATE TABLE custom_tools (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  person TEXT NOT NULL,
  name TEXT NOT NULL,
  kind TEXT NOT NULL,
  items TEXT NOT NULL,
  created_at INTEGER NOT NULL,
  updated_at INTEGER NOT NULL
);
--> statement-breakpoint
CREATE TABLE space_sections (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  person TEXT NOT NULL,
  title TEXT NOT NULL,
  body TEXT NOT NULL,
  created_at INTEGER NOT NULL,
  updated_at INTEGER NOT NULL
);
--> statement-breakpoint
CREATE TABLE custom_prompts (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  person TEXT NOT NULL,
  text TEXT NOT NULL,
  created_at INTEGER NOT NULL
);
--> statement-breakpoint
CREATE TABLE space_edits (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  person TEXT NOT NULL,
  summary TEXT NOT NULL,
  created_at INTEGER NOT NULL
);
--> statement-breakpoint
CREATE TABLE help_feedback (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  person TEXT NOT NULL,
  idea TEXT NOT NULL,
  kind TEXT NOT NULL,
  liked INTEGER NOT NULL,
  created_at INTEGER NOT NULL
);

CREATE TABLE inbox_messages (
  id integer PRIMARY KEY AUTOINCREMENT,
  recipient text NOT NULL,
  category text NOT NULL,
  importance text NOT NULL DEFAULT 'info',
  title text NOT NULL,
  body text NOT NULL,
  source_key text,
  read_riss integer NOT NULL DEFAULT 0,
  read_dayne integer NOT NULL DEFAULT 0,
  archived_riss integer NOT NULL DEFAULT 0,
  archived_dayne integer NOT NULL DEFAULT 0,
  created_at integer NOT NULL
);
--> statement-breakpoint
CREATE UNIQUE INDEX inbox_messages_source_key_idx ON inbox_messages (source_key);
--> statement-breakpoint
CREATE TABLE space_log (
  id integer PRIMARY KEY AUTOINCREMENT,
  actor text NOT NULL,
  category text NOT NULL,
  summary text NOT NULL,
  created_at integer NOT NULL
);

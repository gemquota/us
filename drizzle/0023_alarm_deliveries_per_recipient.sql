CREATE TABLE alarm_deliveries (
  id integer PRIMARY KEY AUTOINCREMENT NOT NULL,
  kind text NOT NULL,
  notice_id integer,
  recipient text NOT NULL,
  dedupe_key text NOT NULL,
  label text NOT NULL,
  level integer,
  due_at integer,
  status text NOT NULL DEFAULT 'pending',
  attempts integer NOT NULL DEFAULT 0,
  prearm_attempts integer NOT NULL DEFAULT 0,
  method text,
  token text,
  last_attempt_at integer,
  delivered_at integer,
  created_at integer NOT NULL,
  updated_at integer NOT NULL
);
--> statement-breakpoint
CREATE UNIQUE INDEX alarm_deliveries_dedupe_key_unique ON alarm_deliveries (dedupe_key);

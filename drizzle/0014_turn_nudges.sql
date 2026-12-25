CREATE TABLE nudges (
  id integer PRIMARY KEY AUTOINCREMENT,
  from_person text NOT NULL,
  to_person text NOT NULL,
  prompt text NOT NULL,
  created_at integer NOT NULL,
  delivered_at integer,
  delivery_token text,
  seen_at integer
);

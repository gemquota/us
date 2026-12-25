CREATE TABLE piece_comments (
  id integer PRIMARY KEY AUTOINCREMENT,
  piece_id integer NOT NULL,
  person text NOT NULL,
  body text NOT NULL,
  created_at integer NOT NULL,
  updated_at integer NOT NULL
);
--> statement-breakpoint
CREATE INDEX piece_comments_piece_idx ON piece_comments (piece_id, id);

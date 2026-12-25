ALTER TABLE space_settings ADD theme_name text NOT NULL DEFAULT 'Midnight hearts';
--> statement-breakpoint
ALTER TABLE space_settings ADD theme_data text;
--> statement-breakpoint
ALTER TABLE space_settings ADD heading_font text NOT NULL DEFAULT 'caveat';
--> statement-breakpoint
ALTER TABLE space_settings ADD body_font text NOT NULL DEFAULT 'system';
--> statement-breakpoint
CREATE TABLE custom_themes (
  id integer PRIMARY KEY AUTOINCREMENT,
  person text NOT NULL,
  name text NOT NULL,
  data text NOT NULL,
  created_at integer NOT NULL,
  updated_at integer NOT NULL
);

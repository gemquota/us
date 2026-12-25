ALTER TABLE nudges ADD COLUMN delivery_attempts integer NOT NULL DEFAULT 0;
--> statement-breakpoint
ALTER TABLE nudges ADD COLUMN last_delivery_attempt_at integer;

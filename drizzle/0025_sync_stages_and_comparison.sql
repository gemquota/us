ALTER TABLE sync_runs ADD COLUMN stages TEXT;
--> statement-breakpoint
ALTER TABLE sync_runs ADD COLUMN pub_sha TEXT;
--> statement-breakpoint
ALTER TABLE sync_runs ADD COLUMN behind_count INTEGER;
--> statement-breakpoint
ALTER TABLE sync_runs ADD COLUMN comparison TEXT;
--> statement-breakpoint
ALTER TABLE sync_runs ADD COLUMN flags TEXT;

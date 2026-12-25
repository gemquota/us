ALTER TABLE notices ADD COLUMN remind_at integer;
--> statement-breakpoint
ALTER TABLE notices ADD COLUMN alarm_for text;
--> statement-breakpoint
ALTER TABLE notices ADD COLUMN alarm_fired_at integer;
--> statement-breakpoint
ALTER TABLE notices ADD COLUMN alarm_delivered_at integer;
--> statement-breakpoint
ALTER TABLE notices ADD COLUMN alarm_delivered_to text;
--> statement-breakpoint
ALTER TABLE notices ADD COLUMN alarm_seen_riss integer NOT NULL DEFAULT 0;
--> statement-breakpoint
ALTER TABLE notices ADD COLUMN alarm_seen_dayne integer NOT NULL DEFAULT 0;
--> statement-breakpoint
ALTER TABLE notices ADD COLUMN alarm_snooze_riss integer;
--> statement-breakpoint
ALTER TABLE notices ADD COLUMN alarm_snooze_dayne integer;

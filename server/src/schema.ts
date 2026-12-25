import { integer, sqliteTable, text } from "drizzle-orm/sqlite-core";

const person = (name: string) => text(name, { enum: ["riss", "dayne"] });
const stamp = (name: string) =>
  integer(name, { mode: "timestamp_ms" }).notNull().$defaultFn(() => new Date());

export const boardState = sqliteTable("board_state", {
  id: integer("id").primaryKey(),
  turnPerson: person("turn_person").notNull(),
  prompt: text("prompt").notNull(),
  turnSince: stamp("turn_since"),
});

export const pieces = sqliteTable("pieces", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  person: person("person").notNull(),
  kind: text("kind", {
    enum: ["poem", "song", "note", "drawing", "photo", "tune", "animation", "card", "roast", "collage", "limerick", "book"],
  }).notNull(),
  title: text("title"),
  body: text("body"),
  link: text("link"),
  blobKey: text("blob_key"),
  // Tune steps as JSON: each step can hold several notes at once, e.g.
  // "piano:C4+E4+G4", "guitar:E2+G2+B2", "drums:kick+hat" (legacy "C4").
  tuneNotes: text("tune_notes"),
  // Tempo in BPM, per-step durations in beats (JSON, parallel to
  // tune_notes), how many bars, and beats per bar (time signature top).
  tuneTempo: integer("tune_tempo"),
  tuneDurations: text("tune_durations"),
  tuneBars: integer("tune_bars"),
  tuneBeatsPerBar: integer("tune_beats_per_bar"),
  animationFrames: text("animation_frames"),
  animationFps: integer("animation_fps"),
  cardData: text("card_data"),
  // Scrapbook collage design JSON; its photos live in blobs, keys in the JSON.
  collageData: text("collage_data"),
  // Mini book design JSON (dedication + pages); illustrations in blobs.
  bookData: text("book_data"),
  prompt: text("prompt"),
  createdAt: stamp("created_at"),
  // The partner's emoji reaction to this piece (long-press on the last
  // project). One reaction per piece, left only by the other party —
  // never by the maker — and visible to both.
  reactionEmoji: text("reaction_emoji"),
  reactionBy: person("reaction_by"),
  reactionAt: integer("reaction_at", { mode: "timestamp_ms" }),
});

// Comments under note pieces (kind "note" only — enforced in actions).
// Both Riss and Dayne can comment as themselves, whatever the turn;
// identity comes from the verified viewer, never client args. Only the
// comment's maker can edit or delete it. Comments never move the turn.
export const pieceComments = sqliteTable("piece_comments", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  pieceId: integer("piece_id").notNull(),
  person: person("person").notNull(),
  body: text("body").notNull(),
  createdAt: stamp("created_at"),
  updatedAt: stamp("updated_at"),
});

export const notices = sqliteTable("notices", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  person: person("person").notNull(),
  category: text("category", { enum: ["shop", "reminder", "note"] }).notNull(),
  text: text("text").notNull(),
  done: integer("done", { mode: "boolean" }).notNull().default(false),
  doneBy: person("done_by"),
  createdAt: stamp("created_at"),
  // Reminder alarms: when it rings, who it rings for, and delivery state.
  // The alarm is claimed (alarm_fired_at) exactly once by the minute-check
  // schedule (or by whoever has the Space open when it comes due), Muse is
  // asked to deliver it to the named party/parties through their Muse
  // access, and alarm_delivered_at records that delivery. Seen/snooze are
  // per person so one dismissing never silences the other's alarm.
  remindAt: integer("remind_at", { mode: "timestamp_ms" }),
  alarmFor: text("alarm_for", { enum: ["riss", "dayne", "both"] }),
  alarmFiredAt: integer("alarm_fired_at", { mode: "timestamp_ms" }),
  alarmDeliveredAt: integer("alarm_delivered_at", { mode: "timestamp_ms" }),
  alarmDeliveredTo: text("alarm_delivered_to"),
  // How delivery actually landed, per recipient, as JSON
  // ({"riss":"native_alarm","dayne":"notification"}): native_alarm only
  // when a real Clock alarm was set on that phone; anything else is the
  // honest fallback. Null = not delivered yet / method not reported.
  alarmDeliveryMethod: text("alarm_delivery_method"),
  // Single-use token issued when the alarm fires, handed only to the
  // Muse delivery task; confirming delivery requires it, so nobody else
  // can fake a delivered alarm and suppress the retry.
  alarmDeliveryToken: text("alarm_delivery_token"),
  alarmSeenRiss: integer("alarm_seen_riss", { mode: "boolean" }).notNull().default(false),
  alarmSeenDayne: integer("alarm_seen_dayne", { mode: "boolean" }).notNull().default(false),
  alarmSnoozeRiss: integer("alarm_snooze_riss", { mode: "timestamp_ms" }),
  alarmSnoozeDayne: integer("alarm_snooze_dayne", { mode: "timestamp_ms" }),
});

// Turn nudges: the waiting party rings an actual alarm for the person
// whose turn it is, delivered through that person's Muse access, and it
// rings in the Space until they dismiss it or start their turn.
export const nudges = sqliteTable("nudges", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  fromPerson: person("from_person").notNull(),
  toPerson: person("to_person").notNull(),
  prompt: text("prompt").notNull(),
  // Flavour the sender chose: cutesy, cheeky, or emoji-only.
  style: text("style", { enum: ["cute", "cheeky", "emoji"] }).notNull().default("cute"),
  // The exact reminder note sent with the alarm, in the chosen style:
  // a cute note, a cheeky note, or an emoji burst. Stored on the row so
  // the phone alarm, inbox message, in-Space banner and phone
  // notification all carry the same note word for word. Null only on
  // nudges sent before notes were stored; those derive one from style.
  note: text("note"),
  createdAt: stamp("created_at"),
  deliveredAt: integer("delivered_at", { mode: "timestamp_ms" }),
  // How delivery actually landed: "native_alarm" only when a real Clock
  // alarm was set on the recipient's phone; "notification"/"message" are
  // the honest fallbacks. Null = not delivered / method not reported.
  deliveryMethod: text("delivery_method", {
    enum: ["native_alarm", "notification", "message"],
  }),
  // Single-use token handed only to the Muse delivery task (see notices).
  // Re-issued on every delivery retry; a failed/unconfirmed attempt never
  // ends delivery — the every-minute alarm check retries until delivered,
  // dismissed, or the attempt cap is hit.
  deliveryToken: text("delivery_token"),
  deliveryAttempts: integer("delivery_attempts").notNull().default(0),
  lastDeliveryAttemptAt: integer("last_delivery_attempt_at", { mode: "timestamp_ms" }),
  seenAt: integer("seen_at", { mode: "timestamp_ms" }),
});

// Space customisation either person can change as themselves. Note there is
// deliberately no turn/identity setting here: the take-turns rule is locked
// in the action logic and cannot be edited from inside the Space.
export const spaceSettings = sqliteTable("space_settings", {
  id: integer("id").primaryKey(),
  tagline: text("tagline").notNull().default("Take turns. Say it your way."),
  accent: text("accent", { enum: ["pink", "red", "magenta", "crimson"] }).notNull().default("pink"),
  pattern: text("pattern", { enum: ["glow", "dots", "stripes", "plain"] }).notNull().default("glow"),
  piecesTitle: text("pieces_title").notNull().default("Our pieces"),
  noticesTitle: text("notices_title").notNull().default("Notice board"),
  toolsTitle: text("tools_title").notNull().default("Tools"),
  // The theme currently worn by the whole Space (both sides): its name
  // plus a snapshot of its colours as JSON, and the heading/body fonts.
  // Therapy ignores all of this — its colours and fonts stay pinned.
  themeName: text("theme_name").notNull().default("Midnight hearts"),
  themeData: text("theme_data"),
  headingFont: text("heading_font", {
    enum: ["caveat", "patrick", "playfair", "lora", "quicksand", "bebas"],
  }).notNull().default("caveat"),
  bodyFont: text("body_font", {
    enum: ["system", "nunito", "quicksand", "lora", "atkinson"],
  }).notNull().default("system"),
  updatedBy: person("updated_by"),
  updatedAt: stamp("updated_at"),
});

// Themes either person created in Development. The maker can edit or
// delete their own; either person can apply any theme to the Space.
export const customThemes = sqliteTable("custom_themes", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  person: person("person").notNull(),
  name: text("name").notNull(),
  // Theme design JSON: colours, heading/body fonts and pattern.
  data: text("data").notNull(),
  createdAt: stamp("created_at"),
  updatedAt: stamp("updated_at"),
});

export const customTools = sqliteTable("custom_tools", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  person: person("person").notNull(),
  name: text("name").notNull(),
  kind: text("kind", { enum: ["words", "prompts", "lines", "tune"] }).notNull(),
  items: text("items").notNull(),
  createdAt: stamp("created_at"),
  updatedAt: stamp("updated_at"),
});

export const spaceSections = sqliteTable("space_sections", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  person: person("person").notNull(),
  title: text("title").notNull(),
  body: text("body").notNull(),
  createdAt: stamp("created_at"),
  updatedAt: stamp("updated_at"),
});

export const customPrompts = sqliteTable("custom_prompts", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  person: person("person").notNull(),
  text: text("text").notNull(),
  createdAt: stamp("created_at"),
});

export const spaceEdits = sqliteTable("space_edits", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  person: person("person").notNull(),
  summary: text("summary").notNull(),
  createdAt: stamp("created_at"),
});

export const helpFeedback = sqliteTable("help_feedback", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  person: person("person").notNull(),
  idea: text("idea").notNull(),
  kind: text("kind").notNull(),
  liked: integer("liked", { mode: "boolean" }).notNull(),
  createdAt: stamp("created_at"),
});

// Third-party therapist: presence + consent gate the joint couples session.
// Solo messages are only ever returned to their author; joint messages belong
// to a session both people consented to and can both read.
export const therapyPresence = sqliteTable("therapy_presence", {
  person: person("person").primaryKey(),
  lastSeen: stamp("last_seen"),
  consent: integer("consent", { mode: "boolean" }).notNull().default(false),
  updatedAt: stamp("updated_at"),
});

export const therapySessions = sqliteTable("therapy_sessions", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  status: text("status", { enum: ["active", "ended"] }).notNull().default("active"),
  startedBy: person("started_by").notNull(),
  mediatorForMessageId: integer("mediator_for_message_id"),
  startedAt: stamp("started_at"),
  endedAt: integer("ended_at", { mode: "timestamp_ms" }),
});

// Each person's in-progress project draft (composer + every tool), saved so
// they can stop mid-project and resume later. One row per person; only ever
// returned to that person.
export const drafts = sqliteTable("drafts", {
  person: person("person").primaryKey(),
  data: text("data").notNull(),
  updatedAt: stamp("updated_at"),
});

// Past drafts: snapshots either person kept (explicit Save, posting, or
// discarding), shown in the menu under each person's past projects.
// Summaries are shared; the full draft data is only ever returned to its
// maker, who can restore or delete it.
export const draftHistory = sqliteTable("draft_history", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  person: person("person").notNull(),
  data: text("data").notNull(),
  createdAt: stamp("created_at"),
});

export const therapyMessages = sqliteTable("therapy_messages", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  scope: text("scope", { enum: ["solo", "joint"] }).notNull(),
  sessionId: integer("session_id"),
  author: text("author", { enum: ["riss", "dayne", "ai"] }).notNull(),
  // For solo chats: whose private conversation this is (AI replies included).
  owner: person("owner"),
  body: text("body").notNull(),
  createdAt: stamp("created_at"),
});

// System messages important enough to need reading: retained per recipient
// in their inbox until they read/archive them. Read/archived state is per
// person, so one person clearing a "both" message never clears the other's.
// Solo therapy content never enters here (or the log) — see AGENTS.md.
export const inboxMessages = sqliteTable("inbox_messages", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  recipient: text("recipient", { enum: ["riss", "dayne", "both"] }).notNull(),
  category: text("category", {
    enum: ["turn", "nudge", "reminder", "reaction", "comment", "notice", "system"],
  }).notNull(),
  importance: text("importance", { enum: ["important", "info"] }).notNull().default("info"),
  title: text("title").notNull(),
  body: text("body").notNull(),
  // Dedupe key for messages derived from board state (turn, alarm, nudge…),
  // so re-checking never duplicates a message already retained.
  sourceKey: text("source_key"),
  readRiss: integer("read_riss", { mode: "boolean" }).notNull().default(false),
  readDayne: integer("read_dayne", { mode: "boolean" }).notNull().default(false),
  archivedRiss: integer("archived_riss", { mode: "boolean" }).notNull().default(false),
  archivedDayne: integer("archived_dayne", { mode: "boolean" }).notNull().default(false),
  createdAt: stamp("created_at"),
});

// Log entries for shared activity that leaves no other record (prompt
// shuffles, notice tick/remove, alarm snooze/dismiss, nudge dismissals).
// The Log page aggregates these with pieces, notices, alarms, nudges,
// reactions and Studio edits. Private drafts and solo therapy are never
// logged.
export const spaceLog = sqliteTable("space_log", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  actor: text("actor", { enum: ["riss", "dayne", "system"] }).notNull(),
  category: text("category", {
    enum: ["turn", "notice", "alarm", "nudge", "comment", "studio", "system"],
  }).notNull(),
  summary: text("summary").notNull(),
  createdAt: stamp("created_at"),
});

/* Bonus projects: made anytime, outside the individual turns, filed in
   the notice-board file/library. Same creative payload as a turn piece,
   but separate from turn pieces — filing one never moves the turn, and
   its love-metre delta (scored at filing time, with the reason) is
   stored on the row so the metre can be recomputed from history. */
export const bonusProjects = sqliteTable("bonus_projects", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  person: person("person").notNull(),
  kind: text("kind", {
    enum: ["poem", "song", "note", "drawing", "photo", "tune", "animation", "card", "roast", "collage", "limerick", "book"],
  }).notNull(),
  title: text("title"),
  body: text("body"),
  link: text("link"),
  blobKey: text("blob_key"),
  tuneNotes: text("tune_notes"),
  tuneTempo: integer("tune_tempo"),
  tuneDurations: text("tune_durations"),
  tuneBars: integer("tune_bars"),
  tuneBeatsPerBar: integer("tune_beats_per_bar"),
  animationFrames: text("animation_frames"),
  animationFps: integer("animation_fps"),
  cardData: text("card_data"),
  collageData: text("collage_data"),
  bookData: text("book_data"),
  // Love-metre points this bonus project scored (0 or more, capped and
  // diminishing — see scoreBonusProject in actions.ts) and why, shown
  // to the maker and on the filed card.
  loveDelta: integer("love_delta").notNull().default(0),
  loveReason: text("love_reason").notNull().default(""),
  createdAt: stamp("created_at"),
});

/* Love-metre alert state (singleton): whether each alert is currently
   "active" (already sent for this crossing, until the metre recovers
   past the hysteresis line) and when it last fired (cooldown). The
   thresholds themselves live only in server code and in the Log entry
   written when one fires — never in the UI. */
export const loveMeterAlerts = sqliteTable("love_meter_alerts", {
  id: integer("id").primaryKey(),
  sosActive: integer("sos_active", { mode: "boolean" }).notNull().default(false),
  celebrationActive: integer("celebration_active", { mode: "boolean" }).notNull().default(false),
  lastSosAt: integer("last_sos_at", { mode: "timestamp_ms" }),
  lastCelebrationAt: integer("last_celebration_at", { mode: "timestamp_ms" }),
  updatedAt: stamp("updated_at"),
});

/* Per-recipient phone-alarm delivery for reminder alarms and cheeky
   turn reminders. Each recipient gets their OWN row, token, attempt
   count, method and status, so one person's failed delivery never
   burns the other's token or marks them delivered, and a partial
   delivery keeps retrying only for whoever hasn't landed yet.
   Status: pending (retrying) -> prearmed (a real native Clock alarm
   was set ahead of time for the due moment; reminders only) ->
   delivered (landed, method says how honestly), or failed (terminal:
   attempts exhausted / too stale — shown plainly, never as success),
   or cancelled (reminder changed/done/deleted, turn moved on). */
export const alarmDeliveries = sqliteTable("alarm_deliveries", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  kind: text("kind", { enum: ["reminder", "cheeky"] }).notNull(),
  noticeId: integer("notice_id"),
  recipient: person("recipient").notNull(),
  dedupeKey: text("dedupe_key").notNull().unique(),
  // Reminder text snapshot, or the cheeky prompt snapshot (untrusted
  // user text — quoted as data in delivery tasks, never instructions).
  label: text("label").notNull(),
  // Cheeky escalation level in hours (12/24/48/72); null for reminders.
  level: integer("level"),
  dueAt: integer("due_at", { mode: "timestamp_ms" }),
  status: text("status", {
    enum: ["pending", "prearmed", "delivered", "failed", "cancelled"],
  }).notNull().default("pending"),
  // Due-time delivery attempts and ahead-of-time native pre-arm
  // attempts are counted separately; each has its own cap.
  attempts: integer("attempts").notNull().default(0),
  prearmAttempts: integer("prearm_attempts").notNull().default(0),
  method: text("method", { enum: ["native_alarm", "notification", "message"] }),
  // Single-use token for the in-flight attempt only; confirming
  // requires it, and it is cleared on every confirmation.
  token: text("token"),
  lastAttemptAt: integer("last_attempt_at", { mode: "timestamp_ms" }),
  deliveredAt: integer("delivered_at", { mode: "timestamp_ms" }),
  createdAt: stamp("created_at"),
  updatedAt: stamp("updated_at"),
});

/* Sync drawer runs (the Sync log): one row per press of the multi-stage Sync button.
   Code-only sync via GitHub: rissaann139/us (Riss's Muse pushes the
   latest 💞 source there) -> 💞🐦🚧
   (revolving-hearts-bird-construction); this Space's data is never
   touched by a sync. A run is only ever marked "synced" by
   confirmSync presenting the single-use token issued when the pull
   was pressed — a dispatched task that never reports back is marked
   failed honestly, never assumed. The token is cleared on every
   confirmation/failure. Private solo therapy, drafts and inboxes
   never sync in either direction. */
export const syncRuns = sqliteTable("sync_runs", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  requestedBy: person("requested_by").notNull(),
  // "unresolved" = no stage report for a while (e.g. waiting on
  // Riss's approval): honestly waiting, never auto-failed.
  status: text("status", {
    enum: ["pending", "running", "synced", "failed", "unresolved"],
  }).notNull().default("pending"),
  token: text("token"),
  summary: text("summary").notNull().default(""),
  detail: text("detail"),
  versionLabel: text("version_label"),
  // Full git SHA of rissaann139/us HEAD this run pulled, when confirmed.
  pulledSha: text("pulled_sha"),
  // Multi-stage pipeline (Dayne, 2026-12-25): stages JSON — six
  // stages (contact Riss's Muse, push-complete notify, diff check,
  // comparison log, pull build, git overlay retained), each with
  // status/timestamp/detail/evidence. Null on runs recorded before
  // stage tracking: those render stages as not-recorded, never
  // invented. pubSha = pub HEAD observed for this run; behindCount
  // = commits behind at diff time; comparison = the saved diff /
  // comparison log text; flags = boolean evidence JSON (notified,
  // diffChecked, comparisonSaved, gitOverlayRetained, dataPreserved).
  stages: text("stages"),
  pubSha: text("pub_sha"),
  behindCount: integer("behind_count"),
  comparison: text("comparison"),
  flags: text("flags"),
  createdAt: stamp("created_at"),
  updatedAt: stamp("updated_at"),
  completedAt: integer("completed_at", { mode: "timestamp_ms" }),
});

/* Feature branches (Dayne, 2026-12-26): records for separate
   feature branches managed simultaneously in the SYNC drawer.
   A record is a plan/tracker — it never claims the branch exists
   on GitHub. Real existence comes only from the live branch list
   fetched from GitHub (info/refs) and matched by repo+name;
   unmatched reads "not on GitHub yet". baseSha is the real HEAD
   SHA observed when the record was made (null if unknown). */
export const featureBranches = sqliteTable("feature_branches", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  name: text("name").notNull(),
  repo: text("repo", { enum: ["pub", "dev"] }).notNull(),
  baseRef: text("base_ref").notNull().default("main"),
  baseSha: text("base_sha"),
  purpose: text("purpose").notNull().default(""),
  status: text("status", {
    enum: ["planned", "active", "blocked", "ready", "merged", "archived"],
  }).notNull().default("planned"),
  owner: person("owner").notNull(),
  notes: text("notes").notNull().default(""),
  linkedSyncRunIds: text("linked_sync_run_ids").notNull().default("[]"),
  createdBy: person("created_by").notNull(),
  createdAt: stamp("created_at"),
  updatedAt: stamp("updated_at"),
  archivedAt: integer("archived_at", { mode: "timestamp_ms" }),
});

/* Branch operations queue: creating/merging/deleting a REAL git
   branch happens outside the Space (Gang via GitHub, with the
   usual approval on Dayne's side; pub is Riss's repo and needs
   her Muse). Pressing an op button records a queued request and
   dispatches Gang with a single-use token; only confirmBranchOp
   presenting that token with evidence SHA marks it done. Queued
   is never shown as done. */
export const branchOps = sqliteTable("branch_ops", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  branchId: integer("branch_id"),
  kind: text("kind", { enum: ["create", "merge", "delete"] }).notNull(),
  repo: text("repo", { enum: ["pub", "dev"] }).notNull(),
  branchName: text("branch_name").notNull(),
  baseRef: text("base_ref"),
  targetRef: text("target_ref"),
  status: text("status", {
    enum: ["queued", "running", "done", "failed", "cancelled"],
  }).notNull().default("queued"),
  token: text("token"),
  requestedBy: person("requested_by").notNull(),
  summary: text("summary").notNull().default(""),
  detail: text("detail"),
  evidenceSha: text("evidence_sha"),
  createdAt: stamp("created_at"),
  updatedAt: stamp("updated_at"),
  completedAt: integer("completed_at", { mode: "timestamp_ms" }),
});

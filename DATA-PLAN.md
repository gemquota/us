# DATA-PLAN — 💞🐦🚧

## Source
- GitHub `rissaann139/us` (public), HEAD `36a0c57` "Push latest 💞 Space source",
  cloned 2026-12-25 after Dayne's explicit go-ahead ("Go ahead — copy and build
  rissaann139/us as 💞🐦🚧") following the execution-risk warning.
- Copied verbatim: `client/src/App.tsx` (12,767 lines), `client/src/theme.css`,
  `server/src/actions.ts` (4,860 lines, 59 actions), `server/src/schema.ts`
  (23 tables), `drizzle/0001–0023` + journal. Scaffold-identical files
  (api/main/build/tsconfigs) kept from this Space; `space.json`/title kept as
  💞🐦🚧 / slug `revolving-hearts-bird-construction`.
- `lucide-react` added via runtime dependency tool (0.469.0); source repo's
  `file:` path into Riss's space-deps was not copied.
- No secrets found in repo (grep for key/secret/password/token patterns: none);
  no personal data rows in repo — data starts fresh/empty (board, notices,
  drafts, therapy, inbox all empty; first turn defaults to Riss per source).

## Identity rebind (only deliberate deviation)
- Source: owner = Riss, Dayne = verified peer (`DAYNE_MUSE_ID`).
- This copy: owner = Dayne, Riss = verified peer (`RISS_MUSE_ID` from Dayne's
  Muse Network connection record for Ann Anne). Unverified as a peer-viewer ID
  until Riss opens the shared copy; if unmatched she stays read-only and the
  constant is the one-line fix.
- `assertDayneOwnWork` exemption changed from `viewer.isOwner` to
  `verifiedPerson === "riss"` — otherwise Dayne-as-owner would exempt his
  delegate (Gang) and break the own-work rule.
- All other locks unchanged: turn rule, maker-only edits, note comments,
  solo-therapy privacy with no owner override, delegate refusals.

## Long-term data behavior
- `fireReminderAlarms` is designed for an every-minute silent schedule
  (also called by the open page); install via artifact-action cron after build.
- No sync with 💞 — this is a separate copy with its own database.

## SYNC drawer (2026-12-25)
- Ported from 💞🐦's vertical SYNC drawer, retargeted per Dayne to sync
  via GitHub: source repo `rissaann139/us` (public; Riss's Muse pushes
  latest 💞 source there — request sent separately, approval pending),
  target this 💞🐦🚧 fork. No direct 💞→💞🐦🚧 pull.
- Repo commits fetched server-side in `getSyncState` from the repo's
  public GitHub commits Atom feed
  (`https://github.com/rissaann139/us/commits.atom`; the unauthenticated
  API was 403 rate-limited on this host's egress, feed verified 200 with
  real HEAD `36a0c5756460c481bffe54dbf228ae2792ff644c`), cached 5 min
  in-process with fetched-at shown; fetch failure shown plainly, no
  invented SHA/diff.
- Last-pulled seeded from build provenance above: `36a0c57`. Confirmed
  pulls record the full pulled SHA via `confirmSync` single-use token.
- Pull dispatch: `requestSync` records the run and `ctx.agent.spawnTask`
  starts Gang to pull repo HEAD and rebuild this Space preserving data,
  locks, identity rebind and the drawer; honest failure recording
  (dispatch failure immediate, no-report-back failure after 2h).
- Source zip: privileged allowlist reader over this Space's own source
  files only; Riss/Dayne themselves only, never guest/delegate.

## PUSH to gemquota/us (2026-12-25)
- Dayne: "push my changes in 🚧 to gemquota/us". Repo verified by Gang
  before dispatch: `gemquota/us` exists, public, default branch main,
  empty (409 Git Repository is empty), description "🐦🚧 Canary
  Development Fork of 💞 Muse Space. I love you, Riss. 💕".
- Push is a source-only snapshot: the same allowlist as the source zip
  (43 files: client/src, server/src, drizzle + named root config/docs).
  No app.db/user data, pieces/notices content, solo therapy, inboxes,
  drafts, chat history, secrets/tokens, icons/thumbnails, or
  `*.muse-github-snapshot-sync.json` records. Secret/private scan run
  before pushing (public repo); the only identifier in source is the
  verified-peer Muse ID constant, same class as the one already in
  public rissaann139/us — it grants nothing without platform-verified
  viewer identity.
- Drawer provenance is live, not hard-coded: `getSyncState` also fetches
  `gemquota/us` commits (same GitHub Atom feed + 5-min cache), and the
  SYNC drawer shows its HEAD as "Last pushed" — or "push pending"
  honestly while the repo has no commit. No SHA is baked into source,
  so the pushed snapshot and this Space cannot disagree about it.
- Second push (same day, reported): Dayne's pub/dev version-line format
  ([pub 💞 v0.1.0-1] / [dev 🐦 v0.1.0-1/D], fork-assigned versions, live
  HEAD links/dates in the drawer header) plus CHANGELOG.md added to the
  source snapshot allowlist (44 files). First push had already landed
  (81a0db6, verified by fresh GitHub read; provider added an empty
  README.md initial commit 521eec) before this spec arrived, so the
  changelog/version-line change goes up as a second snapshot commit on
  main. README stays the provider's empty file — version lines live in
  the drawer (live) and CHANGELOG.md, since a snapshot README cannot
  carry its own commit hash.

## Version scheme correction (2026-12-25)
- Dayne: pub release = `v0.1.0-1`, dev release = `v0.1.0-1/D`.
  Scheme: pub is `vX.Y.Z-N`; dev is the same pub base version plus a
  `/D` suffix (`DEV_VERSION = PUB_VERSION + "/D"` in actions.ts, so
  `getSyncState` returns pubVersion `v0.1.0-1` / devVersion
  `v0.1.0-1/D`). CHANGELOG.md dev entry renamed to match. Version
  labelling only — no GitHub Release objects or tags.
- Updated source-only snapshot (same 44-file allowlist incl.
  CHANGELOG.md, secret/private scan before push, no
  data/therapy/inbox/drafts/secrets) pushed to `gemquota/us` main
  with commit message "Set dev release v0.1.0-1/D (pub v0.1.0-1)",
  after verifying HEAD was still
  `6330d238972fa4feffbfcf396e41a9854fa196dc`. No new SHA baked into
  source — the drawer reads `gemquota/us` HEAD live.

- Format update (same day, Dayne's exact lines): drawer header is now
  `[Pub 💞 {pubVersion}] [ℹ️ commits] [{shortSha}] {dd-mm@hh:mm}` /
  `[dev 🐦 {devVersion}] [ℹ️ changelog] [{shortSha}] {dd-mm@hh:mm}` /
  `{age} ✅ Up to date! 🆚 + sync drawer` — capital Pub, ℹ️ links
  (Pub → rissaann139/us commits, dev → gemquota/us CHANGELOG), no
  parentheses/owner-emoji/log word. Age is elapsed since the Pub HEAD
  commit (44m / 1h05m style, ticking); "Up to date!" only when
  behindBy = 0, otherwise the honest behind count. Dev version stays
  `v0.1.0-1/D`. CHANGELOG.md header carries the same two lines (may
  lag one commit; drawer is live). The `v0.1.0-1/D` snapshot had
  already pushed as `f38c8b09b1c00eee539c30ea322edbe9d917de3e`
  (verified by fresh list_commits + CHANGELOG read) before this
  format arrived, so the format goes up as a follow-up snapshot
  commit on gemquota/us main, HEAD re-checked fresh first.

## Version rename vA:/vD: + date format (2026-12-25 18:36)
- Dayne superseded the scheme: pub `vA:0.1.0-1` (A = pub channel),
  dev `vD:0.1.0-1` (D = dev channel), same base `0.1.0-1`, both
  derived in actions.ts from one `BASE_VERSION` constant + prefix.
  Labels lowercase again: `[pub 💞 vA:0.1.0-1]` / `[dev 🐦 vD:0.1.0-1]`.
- Date format `DDMMMHH:MM` uppercase month, Brisbane, no
  separator/year/@ (e.g. `25DEC17:31`) on both drawer lines and the
  CHANGELOG header; line 3 unchanged (dynamic age, honest status).
- Live values only: pub HEAD 36a0c57 25DEC17:31; dev HEAD read live
  from gemquota/us (bd63cec 25DEC18:35 before this change; the
  6330d23/25DEC18:11 in Dayne's pasted template was stale).
- Updated 44-file source-only snapshot pushed to gemquota/us main,
  commit "Rename versions vA:0.1.0-1 / vD:0.1.0-1, date format
  25DEC17:31", fresh HEAD check before, fresh list_commits +
  CHANGELOG read after. No GitHub Release/tag objects.

## Date format dd/MM-hh:mm + line order (2026-12-25 18:50)
- Dayne superseded `25DEC17:31` with `25/12-17:31`
  (`dd/MM-hh:mm`, Brisbane) and asked which field order is best.
  Chosen order, applied in drawer + CHANGELOG header:
  identity → version → commit → when → ℹ️, e.g.
  `[pub 💞 vA:0.1.0-1] [36a0c57] 25/12-17:31 [ℹ️]`.
  Rationale: stable identity/version left for scanning/comparing
  rows; hash+date paired (date describes that commit); ℹ️ last as
  a consistent tap target that doesn't interrupt the data.
- Version box moved to full drawer width, 12px mono nowrap, so
  each line fits one row at 390px without truncating hash/date.
- Versions unchanged (`vA:0.1.0-1` / `vD:0.1.0-1`); line 3
  (dynamic age, honest status, `🆚 + sync drawer`) unchanged.
- Updated 44-file source-only snapshot pushed to `gemquota/us`
  main, commit "Date format dd/MM-hh:mm, version line order
  identity-version-hash-date-info", fresh HEAD check before
  (aa8ada3 expected), fresh list_commits + CHANGELOG read after.
  No GitHub Release/tag objects.

## Justified version lines, no drawer title (2026-12-25 18:55)
- Dayne: "Just display those 3 lines justified in their section
  instead of a drawer title and directly underneath continue with
  the branch navigator."
- Drawer header title + explanation removed; the three live
  pub/dev/status lines are the top section, each justified
  edge-to-edge (flex space-between: identity/version flush left,
  hash + dd/MM-hh:mm distributed between, ℹ️ flush right; line 3
  age / status / 🆚 delta justified the same way). Branch
  navigator directly underneath, then status, pull, sync records,
  source zip, commits, honest limits in existing order. Close
  button moved into the branch navigator heading row (loading/
  error row carries its own). Priority-pickup copy moved into
  Honest limits, not duplicated.
- Line content/order/format and live values unchanged
  (`vA:0.1.0-1` / `vD:0.1.0-1`, live HEAD hashes/dates).
- Updated 44-file source-only snapshot pushed to `gemquota/us`
  main, commit "SYNC drawer: justified version lines replace
  title, branch navigator directly underneath", fresh HEAD check
  before (5e5d31b expected), secret/private scan before push,
  fresh list_commits after. No GitHub Release/tag objects.

## Correction: centred lines, drawer 35vw (2026-12-25 18:58)
- Dayne corrected "justified" to CENTRED, and set the left SYNC
  drawer to 35% of viewport width (35vw, no cap). The justified
  version had already pushed as
  `75450c0ba079d0b28c5a4c5b0dfa5974da74488c`; this correction is a
  follow-up snapshot commit on gemquota/us main, "SYNC drawer 35%
  wide: centred version lines replace title, branch navigator
  directly underneath", fresh HEAD check before (75450c0
  expected), same 44-file allowlist + scan, fresh list_commits
  after.
- Lines centred with normal segment spacing, wrapping at segment
  boundaries in the narrow drawer (≈136px at 390px viewport);
  drawer side padding tightened to px-2. No title, branch
  navigator directly underneath, rest unchanged.
- Metadata block removed from the drawer UI (Dayne, 18:59): the
  current-version/repo/HEAD/into/last-pulled/fork-repo/last-
  pushed/fetched/status lines are gone (redundant with the three
  centred lines); `getSyncState` still returns the underlying
  fields. Only a real GitHub fetch error still renders, so a
  failure is never silent. Included in the same follow-up
  snapshot commit as the centred/35vw correction.

## Drawer content-sized to version lines (2026-12-25 19:24)
- Dayne corrected again: 3 lines centred, drawer just wide enough
  to fit them without wrapping. Lines are nowrap, measured live
  (longest line + padding/borders), drawer width = that, capped
  90vw; app compacts into remaining width and recentres there
  while open (--sync-drawer-w root padding). Supersedes 35vw.
- Updated source-only snapshot pushed to `gemquota/us` main per
  prior pattern (44-file allowlist, scan, fresh HEAD check before,
  fresh list_commits after); verified 390px probe: lines single-row,
  centred, no wrap.

## Drawer version lines single spacing (2026-12-25 21:11)
- Dayne: width good, lines single line spacing, no empty lines
  between them. Cause found by probe: shell touch-target CSS
  (`a[href]` min-height 2rem on coarse pointers) inflated each
  11px line to 32px. Fix: leading 1.2 + my-0 on the three lines,
  min-h-0 on their links (min-width kept, so the content-sized
  drawer width is unchanged), box py-2 → py-1.5.
- Probe 390px: pub line y19 h13, dev y32 h13, status consecutive
  at 13px pitch — no blank row, emoji uncropped, centred,
  single-row, branch navigator directly underneath. 1440px:
  dev y33 h14 (12px × 1.2), same single spacing.
- CHANGELOG entry under vD:0.1.0-1. Source-only snapshot pushed
  to `gemquota/us` main, commit "SYNC drawer version lines
  single spacing", fresh HEAD check before (101820b expected),
  44-file allowlist + secret/private scan clean, fresh
  list_commits after. No GitHub Release/tag objects.

## Sync log + multi-stage pipeline (2026-12-25 21:43)
- Dayne spec: ℹ️ one space after date, version lines +1pt
  (12px/13px), branch navigator + pub commits + fork commits in
  ONE combined module under the lines, pull history renamed
  Sync log with summary minicards (colour filling bar = stages
  done/total, boolean symbols, tap to expand full entry).
- Pipeline stages recorded on sync_runs (migration 0025:
  stages/pub_sha/behind_count/comparison/flags JSON/text):
  contact Riss's Muse (Gang outside Space, her approval;
  Space cannot message a peer Muse — UI says so), notify
  Dayne on push complete, diff check (real data or honestly
  unavailable), comparison log saved, pull into 💞🐦🚧
  preserving data/locks, git tab verified retained as overlay.
  advanceSyncStage (token-gated, not burned) + confirmSync
  boolean evidence; stage done only with evidence. Waiting =
  amber, 2h silence = unresolved (not failed), re-press
  re-dispatches same run. Legacy runs: stages unknown except
  evidenced pull.
- This build does NOT contact Riss's Muse; first real run is
  when Dayne presses Sync. Source-only snapshot pushed to
  gemquota/us main, commit "Sync log minicards, multi-stage
  sync pipeline, combined history module", fresh HEAD check
  first (3691412 expected), scan clean, fresh list_commits
  after. Ledger act_1fe9cfc1a4fc0a9b.

## Branch fix, faint-ⓘ module info, equivalent app scale (2026-12-25 21:56)
- Dayne (moto g57 screenshot lead evidence): branches not displaying
  correctly; hide info text behind a faint i-in-a-circle per module;
  when drawer opens and app width reduces, scale app UI by the
  equivalent factor. Defect named: lane headers stacked centred at
  phone width, row dots centred in their half sat off the lane
  lines with SHA/"is here" text crossing them, fork lane showed no
  fork commits/HEAD; on device also dates wrapping mid-string,
  tall wrapped messages, ℹ️ boxed glyph. Fix: two real lanes
  (pub rissaann139/us main @36a0c57 HEAD+last-pulled, dev
  gemquota/us main live HEAD), nodes on lane lines, compact rows,
  dashed sync connector with honest behind count (0), lucide Info
  icon on version lines. Info/honest-limits text moved behind
  faint ⓘ toggles per module (Branches & history, sync, Sync log,
  Source zip), hidden by default, nothing dropped. App scale =
  remaining/viewport from measured drawer px, transform top-left,
  height compensated, no scale cap; drawer ~45% / app ~55% on
  Dayne's device (scale ~0.55 there), probe numbers reported from
  actual layout measurement. Source-only snapshot pushed to
  gemquota/us main, commit "Fix branch display, module info behind
  faint info icon", fresh HEAD check first (72cce8b expected),
  scan clean, fresh list_commits after. Ledger act_8b7be56533a6f87d.

## Borderless drawer lines/module, full-width tabs, draggable divider (2026-12-25 22:17)
- Dayne: remove pink border around the 3 version lines; branch/commits
  module immediately beneath with no border/padding/title/ⓘ; 3 tab
  buttons full drawer width, 0 left/right padding; draggable line
  spacer after the module resizing it vs the next module.
- Implemented: lines borderless (centred, single spacing, same
  format); drawer width = longest line + 2px right border (no side
  padding), tab row edge-to-edge flex-equal, lane content minimal
  px-2; modules area flex column filling drawer height, branch
  module flex-grow = branchRatio, next module (sync/log/zip)
  flex-grow = 1-ratio, both scroll internally; divider pointer drag
  (touch+mouse, touch-none, pointer capture) + arrow keys, clamped
  so neither module collapses (branch ≥130px-ish, next ≥160px-ish),
  ratio persisted per device in localStorage
  (`sync-drawer-branch-ratio`, default 0.52) and restored on reopen.
  Close × moved to divider right end. Branches-module info text
  dropped from UI per spec (other modules keep faint ⓘ).
- Source-only snapshot pushed to `gemquota/us` main, commit
  "Borderless drawer lines/module, full-width tabs, draggable module
  divider", fresh HEAD check first (a5eb0e0 expected), allowlist +
  secret/private scan, fresh list_commits after. No GitHub
  Release/tag objects. 💞/💞🐦/rissaann139/us untouched, Riss's Muse
  not contacted.
- Additions same build (22:21): Sync button + Sync log combined into
  ONE module below the divider (button h-8 = tab height, full drawer
  width, 0 side padding, faint ⓘ overlaying its right corner with
  sync+log info merged; log scrolls inside module). Download source
  zip removed from UI entirely (module/button/info/mutation/icon);
  server `downloadSourceZip` action stays unexposed. Commit message:
  "Borderless drawer, full-width tabs/sync button, draggable divider,
  drop source zip".

## Investigate 💞 / pub HEAD check (2026-12-26 01:28 AEST)
- Dayne: "Investigate 💞 and update 💞🐦🚧 with any changes."
- `rissaann139/us` HEAD checked live (git ls-remote + clone):
  still `36a0c5756460c481bffe54dbf228ae2792ff644c`
  "Push latest 💞 Space source", 25/12-17:31 Brisbane — identical
  to last pulled `36a0c57`. Repo has only 2 commits; nothing new
  to pull. Behind count 0; fork is up to date with pub.
- 💞 itself (`riss-and-dayne-shared-space`, peer) is not readable
  from this fork's builder sandbox (action listing refused:
  workspace belongs to this Space), so any 💞 change Riss's Muse
  has not pushed to `rissaann139/us` is invisible here. The repo
  remains the sync channel; no private data (therapy/drafts/
  inbox) was read or cloned.
- Fork delta vs pub confirmed as overlay only: App.tsx
  12,767 → 14,230 lines, actions.ts 4,860 → 5,837, schema.ts
  383 → 426 (sync_runs), theme.css byte-identical to pub.
  Identity/privacy locks untouched.
- Pending drawer push reconciled, not duplicated:
  `gemquota/us` HEAD is now `3b306d52f3459e49c03c4cb763ffcb52986bea0c`
  "Borderless drawer, full-width tabs/sync button, draggable
  divider, drop source zip", 26/12-01:27 Brisbane — past the
  `a5eb0e0` the 22:24 approval wait was about. All 45 snapshot
  files in that commit are byte-identical to this Space's local
  source (README.md is the provider's, not local). No code
  change in this investigation; this DATA-PLAN entry is the only
  local diff vs `3b306d5` and needs a snapshot push via the
  parent GitHub connector (builder sandbox has no git
  credentials).
- Lines: `[pub 💞 vA:0.1.0-1] [36a0c57] 25/12-17:31 ℹ️` /
  `[dev 🐦 vD:0.1.0-1] [3b306d5] 26/12-01:27 ℹ️` /
  up to date, `🆚 + sync drawer`.

## Live 💞 feature diff vs fork (2026-12-26 01:33 AEST)
- Dayne: "Check the actual live 💞 space — diff its live features
  against 💞🐦🚧/36a0c57 and port any missing: Studio split menu,
  Development split button, native-alarm nudges, AI frame
  status/cancel."
- Live 💞 inspection (parent, 01:33): Studio circled-∨ "Show Studio
  components" + Development same, note comments, sendNudge native
  Clock first + confirm/dismiss, native reminder alarms; no version
  displayed; board reads 409 view-only for Dayne (identity, not a
  feature gap).
- Pub re-checked live: `rissaann139/us` HEAD still
  `36a0c5756460c481bffe54dbf228ae2792ff644c` (25/12-17:31 Brisbane);
  `gemquota/us` HEAD `3b306d52f3459e49c03c4cb763ffcb52986bea0c`
  (26/12-01:27). Fresh clone of pub diffed against fork source:
  App.tsx pub 12,767 → fork 14,230 lines with only 6 pub lines
  removed (React import line, 3 icon imports, root wrapper + main
  open tag — replaced by the sync-drawer scale wrapper);
  actions.ts pub 4,860 → fork 5,837 with only 7 pub lines removed
  (the identity-rebind lines); theme.css byte-identical. Fork =
  pub base verbatim + sync overlay + identity rebind; nothing was
  dropped in the fork.
- Every named feature is already in the 36a0c57 base, hence in the
  fork: Studio/Development split buttons (circled ∨,
  `aria-label="Show Studio components"` / `"Show Development
  components"`, component menus, outside-tap/Escape close);
  note comments (`addNoteComment`/`editNoteComment`/
  `deleteNoteComment`, maker-only edit/delete, never move the
  turn); native-alarm nudges (`sendNudge` native Clock first with
  honest notification/message fallback, `confirmNudgeDelivery`
  token-gated, `dismissNudge`, retries capped at 8); native
  reminder alarms (per-recipient `alarm_deliveries`, pre-arm +
  due-time delivery, honest method reporting); AI frame
  status/cancel (live spinner + elapsed timer, × cancel via
  `cancelAiGenerate`, ~90s `AI_TIMEOUT_MS` timeout, late responses
  ignored, descriptions/style preserved).
- Nothing to port; no code change. Locks/private untouched (turn
  rule, own-work, solo therapy, maker-only edits). This entry +
  CHANGELOG note are the only local diff vs `3b306d5`, pushed to
  `gemquota/us` main as a source-only snapshot (same allowlist,
  secret/private scan first). Caveat stands: 💞 changes Riss's
  Muse has not pushed to `rissaann139/us` beyond what the live
  inspection observed remain invisible from here.

## Sync connector one row (2026-12-26 02:05 AEST)
- Dayne: connector line "💞 pub 36a0c57 ┄ sync ┄▶ 🐦 dev · ✅ 0
  behind — up to date" wrapped after the 0 at drawer width; it
  fits up to the 0. Shortened to "💞 pub {sha} ┄▶ 🐦 dev ·
  ✅ up to date" (dropped "sync" and "0 behind —"),
  whitespace-nowrap, centred. Behind >0 still shows the real
  dynamic count "⚠️ N behind"; unknown shortens to
  "⚠️ behind unknown" with the full reason in the tooltip.
  Source-only snapshot pushed to `gemquota/us` main per prior
  pattern (allowlist, secret/private scan, fresh HEAD check
  before, fresh list_commits after); probe-verified one row at
  phone width. No data/locks/private touched.
- Accordion drawer (same build, Dayne 02:07): drawer restyled as
  a 2-segment accordion under the 3 version lines — segment 1
  Branches & commits, segment 2 Sync & log — each header tap
  collapses/expands independently (both/either/neither open),
  expand state persisted per device in localStorage
  (`sync-drawer-accordion-branches`/`-sync`, both expanded by
  default), lone open segment takes full height, draggable
  divider retained only while both are open, close × moved to
  segment 1 header. Connector line exactly
  "💞 pub {sha} ┄▶ 🐦 dev · ✅ up to date" with dynamic
  hash/status.

## Drawer review fixes (2026-12-26 02:20 AEST)
- Dayne pasted review; Gang adjudication kept Dayne's deliberate
  vA:/vD: prefixes and dd/MM-hh:mm dates (review's 25-12@
  suggestion superseded), fixing spacing/overflow around them.
- Legacy runs (real history read live: #1 25/12-17:51:34 and
  #2 25/12-21:32:53 Brisbane, both legacy synced noops, pulled
  36a0c57, pubSha unrecorded): "✅ Synced · legacy", full muted
  hatched bar, no 1/6, no dots, no ? booleans; expanded
  "— not recorded (legacy run)" except evidenced pull. The stray
  single green dot was stage 5 (pull) lit — correct indexing,
  wrong signal for legacy; removed with the dots. New runs keep
  stage count, dots (dot i lit iff stage i done), booleans.
- Collapsed cards distinguishable: seconds-precision stamp,
  reason derived only from recorded summary/hashes
  (manual · noop — already up to date), range 36a0c57 → 36a0c57
  (legacy noop range evidenced by its own summary).
- Close × pinned top-right header (32px target), removed from
  branches segment header; backdrop renamed Dismiss.
- Mobile ≤640px drawer 88vw; desktop content-sized ~330px; app
  scale remaining/viewport retained. Lanes stack pub above dev
  on phone, messages line-clamp-2 full width; side-by-side
  ≥641px. Branch ratio default 0.58 under v2 storage key (old
  split left dead void above Sync).
- Header inset px-2, lines centred in padded area beside ×;
  pub ℹ️ = commit history, dev ℹ️ = changelog (title+aria).
- Up-to-date connector banner removed; warning only behind>0
  or unknown. Filters: 4 equal-width one row, zero dimmed.
- CTA dark plum gradient, "Sync latest 💞 → 🐦", no ℹ️ inside;
  module ⓘ in Sync & log segment header (expands segment).
- Accordion 2 segments + draggable divider retained. Pipeline,
  data, locks untouched. Source-only snapshot to gemquota/us
  main, commit "Drawer review fixes: legacy status, close
  placement, mobile width, filters, CTA tone", fresh HEAD check
  first (793dcc0 expected), scan clean, fresh list_commits
  after; if approval pending, reported pending, not landed.
  Ledger act_768dbaa244dc3366.

## Drawer redesign: title-bar toggles, 25% sidebar (2026-12-26 02:27 AEST)
- Dayne superseded 88% mobile width, side-by-side lanes and
  top-right × (that version pushed as 99a3325, fresh-verified).
- Segment 1 title bar: ‹ › flip 💞 pub / 🐦 dev (one side at a
  time, full width, arrows disabled at ends), Branches|Commits
  toggle in the title bar, current side + mode shown, content
  swaps with panel-in animation. No × anywhere; SYNC tab
  toggles and rides drawer edge while open (backdrop/Escape
  still close).
- Sidebar 25vw, 220px minimum, 90vw cap; app scales to
  remaining width. Version lines wrap at segment boundaries
  centred (identity+version / hash+date+ℹ️), vA:/vD: +
  dd/MM-hh:mm kept. Minicards/filters compacted (All·n Open·n
  Done·n Fail·n one equal row, zero dimmed); legacy trust fix,
  plum CTA, no banner, accordion + divider retained. Branch
  ratio default 0.5 (v3 key).
- Push: source-only snapshot to gemquota/us main, commit
  "Drawer title-bar toggles, pub/dev flip, 25% sidebar,
  simplified minicards", fresh HEAD check first (99a3325
  expected), scan clean, fresh list_commits after. Ledger
  act_768dbaa244dc3366.

## Drawer full-screen, flip sidebar reverted (2026-12-26 02:33 AEST)
- Dayne: revert the last sidebar change (02:27 title-bar
  Branches|Commits toggle, ‹ › pub/dev flip, 25vw/220px-min
  sidebar, simplified narrow minicards; pushed bcbab9e), restore
  the 99a3325 review-fix drawer structure (version lines,
  Branches/💞 commits/🐦 commits tabs full-width, two lanes side
  by side, accordion 2 segments + draggable divider, combined
  Sync+log module, filters one row, plum CTA, legacy cards
  honest), then make the drawer expand to fill width and cover
  the whole screen: 100vw × 100dvh overlay phone + desktop, app
  behind fully covered, proportional scale disabled while open
  (identity plumbing retained), content full width, version
  lines single row centred, modules fill height.
- Close affordance chosen: × pinned top-right of the drawer
  header + Escape; SYNC edge tab opens the drawer and is
  covered while open. Review fixes kept (legacy
  "✅ Synced · legacy" no 1/6/?, no duplicate banner, dark plum
  "Sync latest 💞 → 🐦", header inset, ℹ️ labels, vA/vD +
  dd/MM-hh:mm). Branch-ratio storage back to v2 key/0.58.
- Push: source-only snapshot (same 44-file allowlist, secret/
  private scan) to gemquota/us main, commit "Revert title-bar
  flip sidebar; SYNC drawer full-screen", fresh HEAD check first
  (bcbab9e expected), fresh list_commits after; approval pending
  reported pending, never landed. Ledger act_027af8e99c33c509,
  key drawer-fullscreen-revert-flip-push-gemquota-us-2026-12-26.
  Probe 390 + 1440: drawer measured covering whole screen,
  tabs/lanes restored, close driven. Data/locks/private
  untouched.

## Main menu: Home · Make · Us · Dev · More (2026-12-26 02:46 AEST)
- Dayne: reorganize main menu to five top tabs in one row
  (phone + desktop), no split ∨, no Menu dropdown, no footer
  Inbox/Log/About links; slim header (title + current section
  + turn pill). Make sheet = 3×4 grid: pieces row (Our pieces /
  Rissa's pieces / Dayne's pieces, author-filtered, turn
  marker) + Studio 3×3 makers deep-linked (last-used marked).
  Us sheet = Notice board (open badge on Us tab), Therapist 🔒
  private/locked, Score chart, both past projects. Dev sheet =
  Development top + its 7 items once only. More sheet = Inbox
  (unread badge on More tab), Log, About, home-screen
  installer. Sheets Escape/outside-tap close, aria-expanded/
  controls, active tab = current section's parent. Total-pieces
  badge dropped; renamable titles, therapist lock/privacy,
  identity/turn rules, data preserved. SYNC drawer separate —
  own edge tab, no SYNC row in Dev, untouched.
- Push: source-only snapshot (same allowlist, secret/private
  scan) to gemquota/us main, commit "Main menu: Home Make Us
  Dev More", fresh HEAD check first (f3d23db expected), fresh
  list_commits after; approval pending reported pending, never
  landed. Ledger act_da6cf6099af14426, key
  menu-home-make-us-dev-more-push-gemquota-us-2026-12-26.
  Probe 390 + 1440: tab row, each sheet opened, one navigation
  per sheet, Escape close.

## Feature branches (2026-12-26)
- New tables `feature_branches` + `branch_ops` (migration 0026).
  Records are user-created plans; no seed rows.
- Real branch existence/tip SHAs: GitHub git smart-HTTP
  `https://github.com/rissaann139/us.git/info/refs?service=git-upload-pack`
  and `https://github.com/gemquota/us.git/info/refs?service=git-upload-pack`,
  fetched server-side with the commits feed, cached 5 min with
  fetched-at + honest error state. Verified live 2026-12-26
  (gemquota/us: main @ fb74c0d). Ahead/behind not available from
  this feed — never shown/guessed.
- Real branch create/merge/delete: queued op + Gang dispatch
  (spawnTask, token-gated confirmBranchOp with evidence SHA).
  Pub ops route via Riss's Muse; Gang never pushes to
  rissaann139/us.

## Love meter divider + person cards (2026-12-26 03:13 AEST)
- Dayne: directly under the menu, love meter full width as a
  divider with text + percentage contained within it, then
  directly under it two cards for Riss and Dayne with a heart
  emoji between them. Implemented Home-only (Studio/Therapist
  keep their space): edge-to-edge divider bar (label, score %,
  trend arrow inside over the fill; gauge inside bar opens Score
  chart), Riss | 💞 | Dayne cards (turn highlighted, piece count
  + latest piece from board data, tap opens that person's
  pieces). Old centred metre + Riss ♥ Dayne line removed;
  last-move/waiting detail under cards; breadcrumb/turn row
  hidden on Home only so divider touches menu, kept elsewhere;
  turn dot on heart stays. Menu/sheets/badges/drawer/data/locks
  preserved. Probe 390 + 1440: menu, meter text inside bar,
  cards + heart, card tap + gauge driven, widths measured.
- Push: source-only snapshot (same allowlist, secret/private
  scan) to gemquota/us main, commit "Love meter divider under
  menu, Riss/Dayne cards", fresh HEAD check first (538670d
  verified), fresh list_commits after; approval pending
  reported pending, never landed. Ledger act_04d4ecafdfebc55b,
  key love-meter-divider-cards-push-2026-12-26.
- Refinement (Dayne 03:38 AEST): Home button is one BIG heart
  overlapping the menu bar AND the cards — the between-cards
  heart IS the Home button. Centre menu cell reserved, small
  menu heart + decorative card heart removed, metre text split
  either side of the heart inside the bar, turn dot + darker
  circular border kept. Shrinks into the menu row on sheet-open
  / scroll so it blocks no taps. Probe 390 + 1440 overlap +
  tap-from-another-section. Push same source-only allowlist,
  commit "Big heart Home button overlapping menu and cards",
  fresh HEAD check first (09b0609 expected).

## Love meter above menu + Start turn under cards (2026-12-26 03:51 AEST)
- Dayne: love meter at the very top ABOVE the menu (full-width
  divider, text+% inside), menu directly under it; remove the
  Home text block ("No projects yet — the first turn sets it
  moving.", tagline, "Riss's turn", "You're posting as Dayne ·
  turn started 10 hr ago"); attach the Start turn button to the
  bottom of the two Riss/Dayne cards. Implemented Home-only:
  metre lives in the sticky top container above the menu nav
  (stays the top bar), text centred in one line; big heart Home
  button repositioned higher in its menu cell so it overlaps
  menu + cards only, never the metre text, turn dot kept. Cards'
  bottom corners square, Start turn flush under them full row
  width with shared bottom radius, same startTurn action, label
  and disabled-when-not-my-turn rule. Tagline/turn/posting-as
  copy no longer renders on Home (tagline setting still editable
  in Development; identity locks untouched, read-only notices
  remain in Inbox/Log/About). Metre detail (last move / waiting
  slip) kept under the button, empty-state line removed.
  Menu/sheets/cards/drawer/data preserved. Probe 390 + 1440:
  measured order metre > menu > cards > Start turn, removed copy
  absent by text search, button state checked.
- Push: source-only snapshot (same allowlist, secret/private
  scan) to gemquota/us main, commit "Love meter above menu,
  start turn under cards", fresh HEAD check first (74312d1
  expected), fresh list_commits after; approval pending reported
  pending, never landed. Ledger act_1efbd14c232eac5f, key
  love-meter-top-start-turn-cards-push-2026-12-26.

## Condense top dash, heart-outline Home (2026-12-26 04:06 AEST)
- Dayne: top menu slightly thinner; remove the circle around
  the heart, heart itself the border with "Home" inside it;
  cards a little less tall, less spacing; condense the whole
  top main dash. Implemented: metre bar 40px → 32px, menu
  row 73px → 62px (tabs 61px → 53px, labels/badges intact),
  heart Home 92px circle → 84px heart outline (accent stroke,
  darker fill, "Home" centred in upper lobes, turn dot on the
  heart edge; shrinks to 56px in-row on sheet/scroll with
  "Home" at 8px still inside), cards 129px → 116px (tighter
  padding/gaps, name/turn/count/latest intact), Start turn
  54px → 46px, margins between metre/menu/cards/button
  tightened. Measured at 390px (probe bboxes, metre top →
  Start turn bottom): 329px → 277px (−52px). Order metre >
  menu > cards > Start turn, sheets, drawer, data preserved.
  Probe 390 + 1440 screenshots; Create sheet shrink + Home
  tap-back driven.
- Push: source-only snapshot (same allowlist, secret/private
  scan) to gemquota/us main, commit "Condense top dash,
  heart-outline Home", fresh HEAD check first (40e2063
  expected), fresh list_commits after; approval pending
  reported pending, never landed. Ledger act_2adc646bf46fde34,
  key condense-top-dash-heart-border-push-2026-12-26.

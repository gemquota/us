# 💞🐦🚧 changelog

[pub 💞 vA:0.1.0-1](https://github.com/rissaann139/us) [36a0c57](https://github.com/rissaann139/us/commit/36a0c5756460c481bffe54dbf228ae2792ff644c) 25/12-17:31 [ℹ️](https://github.com/rissaann139/us/commits/main)
[dev 🐦 vD:0.1.0-1](https://github.com/gemquota/us) [3b306d5](https://github.com/gemquota/us/commit/3b306d52f3459e49c03c4cb763ffcb52986bea0c) 26/12-01:27 [ℹ️](https://github.com/gemquota/us/blob/main/CHANGELOG.md)

Version scheme: no version scheme existed upstream, so these versions are
assigned here in the fork — they are not upstream-declared versions. One
base version, channel prefix per line: pub is `vA:X.Y.Z-N` (A = pub
channel) and dev is `vD:X.Y.Z-N` (D = dev channel), so pub `vA:0.1.0-1`
pairs with dev `vD:0.1.0-1`. Dates on the two lines are
`dd/MM-hh:mm`, Australia/Brisbane (e.g. `25/12-17:31`). Line order is
identity → version → commit → when → info action: stable
identity/version left for scanning and comparing rows, hash and date
paired (the date describes that commit), and ℹ️ last as a consistent
tap target that doesn't interrupt the data. The SYNC drawer in the
Space shows the same two lines live, with each repo's real HEAD
commit and date read from GitHub, plus
a third line with the age of the pub HEAD commit,
whether this fork is up to date with it, and the fork delta
(`🆚 + sync drawer`). The drawer stays current even when this file's
snapshot of the lines ages by a commit.

## vD:0.1.0-1 — 25-12-2026 · dev 🐦

- Keyboard two octaves, rests, piano roll (Dayne, 26-12-2026):
  the tune-maker keyboard now shows two octaves at once
  (C4–C6 by default, labelled) with little < > buttons shifting
  the window an octave at a time (clamped C2–C4 as the lowest
  octave; synth follows, bass shows C2–C4). A dashed Rest
  button records a silent step at the selected duration, shown
  as a dashed Rest chip in the bar cards and silent in playback.
  The piano icon opens a full-screen piano-roll modal: note
  keys/names down the left edge (C2–C6, plus drum rows when
  drums are in play), bar ruler on top, everything snapped to
  16th notes. Drag a note's body to pick it up and move it
  (pitch + time), drag the little handle at its far-right point
  to make it longer/shorter, tap empty grid to add a note,
  drag empty grid in Select mode to marquee-highlight a group
  that then moves and resizes together (Scroll mode drags the
  grid instead), Delete/Esc/arrows work too, and Play plays
  from the modal. The roll edits the same tune as the step
  sequencer — gaps are rests, sustained/overlapping notes are
  written back as tied "mix:" slices with per-note lengths, so
  playback sustains them; old pieces and drafts parse unchanged,
  and the server accepts the new step forms and any
  16th-multiple step duration.

- Condense top dash, heart-outline Home (Dayne, 26-12-2026):
  the top main dash is tighter overall — love metre bar,
  menu row, Riss/Dayne cards and the attached Start turn
  button all sit closer with less padding (measured at
  390px: metre top to Start turn bottom 329px → 277px;
  menu 73px → 62px, cards 129px → 116px). The circle around
  the heart is gone: the heart shape itself is the Home
  button's border (accent outline, darker fill) with "Home"
  centred inside the upper lobes, still big and overlapping
  the menu and cards, turn dot on the heart's edge. It
  still shrinks into the menu row on sheet-open/scroll,
  with "Home" scaling down inside the smaller heart.
  Order (metre → menu → cards → Start turn), sheets,
  SYNC drawer, data and identity locks preserved.

- Love meter above menu, Start turn under cards (Dayne,
  26-12-2026): the love metre divider moves to the very top of
  Home, ABOVE the menu (full-width bar, text + percentage inside,
  now centred in one line), with the menu directly under it. The
  big heart Home button overlaps the menu and the Riss/Dayne
  cards only — it no longer covers the metre. The text block
  between the cards and the button is gone ("No projects yet…",
  the tagline, "Riss's turn", "You're posting as… · turn started
  …"); turn state reads on the card highlight and the heart's
  turn dot. Start turn is attached flush to the bottom of the
  two cards — full width of the card row, square top corners,
  shared bottom radius, same action/label/enabled rules. The
  metre's last-move/waiting-slip detail sits under the button
  (no empty-state line). Menu, sheets, cards, SYNC drawer, data
  and identity locks preserved.

- Big heart Home button (Dayne, 26-12-2026): the heart between
  the Riss/Dayne cards IS the Home button — one large heart
  centred in the menu's reserved middle cell, overlapping the
  menu bar above and the cards below across the love metre
  divider (darker fill, circular accent border, turn dot kept,
  "Home" label inside). The separate small menu heart and the
  decorative between-cards heart are gone. The metre text splits
  either side of it inside the bar (💗 Love metre | score% ·
  label). It shrinks back into the menu row when a sheet opens
  or the page scrolls so it never blocks Create/Us, sheet or
  card taps.

- Love meter divider under menu, Riss/Dayne cards (Dayne,
  26-12-2026): directly under the top menu on Home, the love
  metre is now a full-width divider bar edge-to-edge with its
  text and percentage contained within the bar over the fill
  (label, score %, trend arrow; gauge at the bar's right end
  opens the score chart). Directly under it, two cards side by
  side — Riss card, a 💞 heart emoji centred on the seam between
  them, Dayne card — each showing the person, turn state (whose
  turn highlighted in their colour), piece count and latest
  piece; tapping a card opens that person's pieces. The old
  centred metre and Riss ♥ Dayne line are gone (no duplicate);
  the last-move/waiting-slip detail sits under the cards, and
  the breadcrumb/turn row hides on Home so the divider touches
  the menu (kept on other sections; turn dot on the heart
  stays). Home only, so Studio/Therapist keep their space.
  Menu, sheets, badges, SYNC drawer, data and locks preserved.

- Two-column drawer switch, heart-centre top menu, feature
  branches segment, long-press reorder (Dayne, 26-12-2026):
  SYNC drawer segment 1 drops the three tabs — its title bar
  holds a Branches|Commits switch and BOTH views show two
  columns (💞 pub | 🐦 dev lanes, then 💞 | 🐦 commit lists)
  using the full-screen width, HEAD/last-pulled markers kept.
  Main menu moves to the very top with the header removed:
  Dev · Create · ♥ Home · Us · More — Home centre with a heart
  in a slightly darker circular border, Create left and Us
  right in the standard header accent, Dev and More outside
  slightly less accented; sheets unchanged (Create = pieces +
  Studio grid, Us = Notes/Therapist/Score/past, Dev =
  Development, More = Inbox/Log/About/installer), badges kept,
  turn shown as a dot on the heart plus a slim
  breadcrumb/turn row under the menu. New drawer segment:
  Feature branches — records for separate branches managed
  simultaneously (feat/… name, pub/dev repo, base ref + real
  base SHA, purpose, status planned/active/blocked/ready/
  merged/archived, owner, notes, linked sync runs), matched
  live against GitHub's real branch list (info/refs): matched
  shows the real tip SHA, unmatched reads "not on GitHub yet",
  real branches without a record show as unmanaged; no
  ahead/behind is shown or guessed. Create/merge/delete of a
  real branch queues a Gang-executed operation (single-use
  token, evidence SHA confirm, pub via Riss's Muse only) and
  reads queued/running/done/failed honestly. Long-press any
  segment header and drag to reorder the three segments
  (Alt+arrows too); order + expand state persist per device,
  divider now splits the first open segment from the rest.
  SYNC stays separate/full-screen; legacy cards, plum CTA,
  version lines, data and locks preserved.

- Main menu reorganized: Home · Make · Us · Dev · More (Dayne,
  26-12-2026): five top tabs in one row on phone and desktop, no
  split ∨ buttons, no Menu dropdown, no footer Inbox/Log/About
  links; slim header (title + current section + turn pill). Make
  opens a 3×4 sheet — pieces row (Our pieces / Rissa's pieces /
  Dayne's pieces, author-filtered with a turn marker) then the
  Studio 3×3 makers deep-linking each maker (last-used marked).
  Us opens Notes (open-count badge also on the Us tab), Therapist
  🔒 private/locked, Score chart and both past-projects. Dev
  opens the Development items once only. More opens Inbox (unread
  badge also on the More tab), Log, About and the home-screen
  installer. Sheets close on Escape/outside tap; the highlighted
  tab is the current section's parent. The SYNC drawer stays
  separate — its own edge tab, untouched. Total-pieces count
  badge dropped; renamable titles, therapist lock/privacy, turn
  rules and all data preserved.

- Revert title-bar flip sidebar; SYNC drawer full-screen (Dayne,
  26-12-2026): the 02:27 redesign below is reverted — no
  Branches | Commits title-bar toggle, no ‹ › pub/dev flip, no
  25vw/220px sidebar, no narrow-simplified minicards. Restored:
  Branches | 💞 commits | 🐦 commits tabs edge-to-edge full
  width, two branch lanes side by side, 2-segment accordion +
  draggable divider, combined Sync button + Sync log module,
  four filters in one equal row, dark plum
  "Sync latest 💞 → 🐦" CTA, legacy cards honest
  ("✅ Synced · legacy", no stage count/?). Then the drawer
  expands to fill the whole screen when open — 100vw × 100dvh
  overlay on phone and desktop, app behind fully covered (no
  proportional scaling while open), version lines single-row
  centred, lanes/minicards using the full width, modules
  filling the height. Close is the × pinned top-right of the
  drawer header (Escape also closes on desktop); the SYNC edge
  tab opens it and is covered while it is open.

- Drawer title-bar toggles, pub/dev flip, 25% sidebar (Dayne,
  26-12-2026 redesign, superseding the 88% phone drawer and
  top-right × below): segment 1's title bar carries a
  Branches | Commits toggle and ‹ › arrows flipping between
  💞 pub and 🐦 dev — one side at a time, full drawer width,
  title bar showing current side + mode, arrows disabled at the
  ends. No close × anywhere; the SYNC tab toggles the drawer and
  rides its edge while open. The sidebar is 25% of viewport
  width with a 220px minimum so toggles, wrapped version lines,
  CTA and minicards stay usable on phone; the app behind scales
  into the remaining width. Sync log minicards and filters are
  compacted for the narrow width (All·n Open·n Done·n Fail·n in
  one equal row); legacy trust fix, dark plum
  "Sync latest 💞 → 🐦" CTA, no duplicate banner, accordion and
  draggable divider retained.

- Drawer review fixes (Dayne, 26-12-2026): legacy sync runs no
  longer contradict themselves — they read "✅ Synced · legacy"
  with a full muted hatched bar, no "1/6 stages", no stage dots
  and no ? booleans; expanded, unrecorded stages read
  "— not recorded (legacy run)" with only the evidenced pull
  done. Collapsed cards now distinguish runs by seconds-precision
  time, reason (e.g. manual · noop — already up to date) and
  commit range (36a0c57 → 36a0c57). The close × is pinned
  top-right of the drawer header, clear of the Sync button. On
  phone (≤640px) the drawer is 88% of viewport width (desktop
  keeps its content-sized ~330px) and the pub/dev lanes stack so
  commit messages get the full width; the app behind still scales
  by remaining/viewport. Header lines keep Dayne's vA:/vD:
  prefixes and dd/MM-hh:mm dates, inset from both edges, with the
  pub ℹ️ labelled commit history and the dev ℹ️ changelog. The
  redundant up-to-date banner under Branches is gone (warning
  only when behind/unknown). The four Sync log filters sit in one
  equal-width row, zero counts dimmed. The Sync CTA is toned to
  the host dark plum palette, labelled "Sync latest 💞 → 🐦",
  with the module ⓘ moved to the Sync & log segment header. The
  2-segment accordion and draggable divider are retained.

- Sync connector line fits one row (Dayne, 26-12-2026): the
  dashed connector under the version lines wrapped after the
  "0" at drawer width ("… ✅ 0 / behind — up to date"). It now
  reads "💞 pub 36a0c57 ┄▶ 🐦 dev · ✅ up to date" — the word
  "sync" and "0 behind —" dropped, `whitespace-nowrap`, centred,
  so the whole line fits one row. Behind by more than zero it
  still states the real count ("⚠️ N behind"); behind unknown
  shortens to "⚠️ behind unknown" with the full explanation in
  the line's tooltip. The drawer is also restyled as a
  2-segment accordion under the three version lines (Dayne,
  26-12-2026): segment 1 "Branches & commits", segment 2
  "Sync & log", each header tap collapses/expands that segment
  independently of the other (both, either, or neither open),
  expand state persists per device, a lone open segment takes
  the full height, and the draggable divider remains while
  both are open. Close × sits on segment 1's header.

- Live 💞 feature diff (Dayne, 26-12-2026): the actual live 💞
  Space was inspected and its features diffed against this fork /
  pub `36a0c57` — Studio split menu, Development split button,
  native-alarm nudges, AI frame status/cancel, plus note comments
  and native reminder alarms. All of them are already in the
  `36a0c57` base this fork carries verbatim (fresh pub clone
  diffed: only 6 App.tsx lines and 7 actions.ts identity-rebind
  lines differ by removal; everything else is the sync overlay),
  and pub HEAD is still `36a0c57`. Nothing was missing, so
  nothing was ported and no code changed; locks and private
  sections untouched.

- Borderless drawer lines/module, full-width tabs, draggable
  module divider (Dayne, 25-12-2026): the pink border/pill
  around the three version lines is gone (lines stay centred,
  single-spaced, same format/links, no background). Immediately
  beneath them the branch/commits module has no border, no
  padding, no "Branches & history" title and no ⓘ button (that
  module's info text left the UI; the other modules keep their
  faint ⓘ panels). The three tab buttons (Branches | 💞 commits
  | 🐦 commits) span the drawer's full width edge to edge with
  0 left/right padding, flexing equally; lane/commit content
  below keeps only minimal px-2 so text doesn't touch the
  drawer edges. After the module, a horizontal line spacer with
  a grab handle can be dragged up/down (touch/mouse pointer
  events, arrow keys too) to resize the branch module vs the
  next module (Sync button + Sync log + source zip): the
  modules area is a flex column filling the drawer height, the
  drag adjusts the branch module's share, each module scrolls
  internally, bounds keep both usable, and the chosen split
  persists per device (localStorage) across reopen. The drawer
  close × moved onto the right end of the divider line. Below
  the divider, the Sync button and Sync log are now ONE combined
  module: the button is the same height as the tab buttons
  above (h-8), full drawer width, 0 left/right padding
  edge-to-edge, with the combined module's faint ⓘ overlaying
  its right corner (sync + log info merged into that one
  panel); the log minicards scroll inside the module below it.
  The Download source zip option is removed from the UI
  entirely — git supersedes it (the server action stays,
  unexposed; no UI entry point remains).

- Branch display fix + module info behind faint ⓘ + equivalent
  app scale (Dayne, 25-12-2026): the branch navigator's lane
  headers stacked centred at phone width and each row's dot+label
  was centred in its half, so dots sat off the lane lines and
  SHA/marker text crossed them, and the fork lane showed no fork
  commits or HEAD. Now two real lanes side by side — 💞 pub
  (rissaann139/us main, HEAD + last-pulled marked) and 🐦 dev
  (gemquota/us main, HEAD marked) — nodes on their lane lines,
  compact rows (hash, dd/MM-hh:mm, one-line message), a dashed
  sync connector stating the honest behind count, full lists in
  the 💞/🐦 commits tabs. The ℹ️ on the version lines is now a
  drawn info icon (the emoji rendered as a boxed glyph on the
  moto g57). All explanatory / honest-limits text in the drawer
  modules (Branches & history, multi-stage sync, Sync log,
  Source zip) is hidden by default behind a little faint ⓘ in
  each module header; tap toggles that module's info panel —
  nothing previously visible was dropped, it moved into the
  panels. When the drawer opens, the app UI takes the remaining
  width beside it and scales by the equivalent factor
  (remaining / viewport, transform origin top-left, height
  compensated) so its spacing shrinks proportionally instead of
  reflowing; closed, scale is 1. No cap on how small the scale
  gets.

- SYNC drawer redesign (Dayne, 25-12-2026): ℹ️ exactly one space
  after the date on the pub/dev lines; all three version lines
  +1pt (12px phone / 13px desktop, drawer re-fits the longest
  line, still centred single-row single-spaced). Branch
  navigator, pub commit history and fork (gemquota/us) history
  combined into ONE "Branches & history" module directly under
  the lines (segmented Branches | 💞 commits | 🐦 commits).
- Pull history is now the Sync log: each entry is a summary
  minicard (status icon, dd/MM-hh:mm, pub → pulled SHA, behind
  count, duration, colour filling bar = stages done / total —
  green complete, amber syncing/waiting, red failed, grey
  queued — stage dots, and boolean evidence as symbols 🔔🔍📝🐦💾
  with ✅/❌/○/?). Tap a minicard to expand the full entry:
  summary, comparison log text, and all six stages with
  status/time/detail/evidence. Pre-stage-tracking entries show
  ? for what wasn't recorded — nothing invented.
- Multi-stage sync pipeline: (1) Gang contacts Riss's Muse
  outside the Space (the Space cannot message a peer Muse;
  Riss's approval required on her side) to push the latest 💞
  code to rissaann139/us, (2) Dayne notified when the push
  completes, (3) real diff check vs last pulled, (4) comparison
  log entry saved on the run (and in this changelog on push),
  (5) latest build pulled into 💞🐦🚧 preserving data/locks,
  (6) SYNC/git tab verified retained as an overlay on top of
  the pulled code. Stages recorded via advanceSyncStage with
  the run token; confirmSync carries the boolean evidence.
  Waiting on Riss is amber/waiting; two hours without a stage
  report is unresolved, never auto-failed, and pressing Sync
  re-dispatches Gang for the same run.

- SYNC drawer version lines: single line spacing — the three
  centred pub/dev/status lines sit consecutively with no empty
  lines or extra vertical gaps between them (leading 1.2, no
  inter-line margins); drawer width unchanged (Dayne,
  25-12-2026).
- SYNC drawer width: just wide enough to fit the longest of the
  three centred pub/dev/status lines without wrapping (the lines
  are measured live, drawer sizes to them, capped at 90vw), and
  the app compacts into the remaining width and recentres there
  while the drawer is open (Dayne, 25-12-2026). Supersedes the
  35%-of-viewport width below.
- SYNC drawer layout: the drawer is 35% of the viewport wide, and
  the three pub/dev/status lines are now its top section, each
  centred in the section with normal segment spacing (wrapping at
  segment boundaries at phone width), replacing the drawer title
  and header explanation; the branch navigator follows directly
  underneath, then the rest of the drawer in its existing order
  (Dayne, 25-12-2026). The old metadata block (current version /
  repo / HEAD / last pulled / last pushed / fetched / status) is
  removed from the drawer UI as redundant with those lines; the
  underlying sync-state fields remain available to other
  consumers. Line content, order, format and live values
  unchanged.
- Version-line dates changed to `dd/MM-hh:mm` Brisbane (e.g.
  `25/12-17:31`) and line order set to identity → version → commit →
  when → ℹ️, in the SYNC drawer and this header (Dayne, 25-12-2026).
- Versions renamed `vA:0.1.0-1` (pub) / `vD:0.1.0-1` (dev): one base
  `0.1.0-1`, channel prefix per line, both derived from a single base
  constant in code so they can't drift (Dayne, 25-12-2026). Version
  lines use lowercase pub/dev labels and `DDMMMHH:MM` Brisbane dates
  (e.g. `25DEC17:31`). Version labelling only — no GitHub Release
  objects or tags.
- SYNC drawer via GitHub: vertical left-edge SYNC tab in 💞🐦🚧 pulling
  source from rissaann139/us (branch navigator, sync records, source-zip
  snapshot, honest limits; priority pickup, token-confirmed).
- This fork's own source pushed to gemquota/us (main): source-only
  snapshot, first landed at 81a0db6 on 25DEC18:06 (Australia/Brisbane).
- pub/dev version lines in the SYNC drawer header, and this changelog.
  The empty README.md in gemquota/us is the provider's initialization
  file; the version lines live here and in the drawer instead, since a
  README baked into a snapshot cannot carry that same snapshot's commit
  hash.

## vA:0.1.0-1 — 25-12-2026 · pub 💞 baseline

- 💞🐦🚧 built from rissaann139/us @ 36a0c57 ("Push latest 💞 Space
  source", 25DEC17:31 Australia/Brisbane), identity rebound for this
  fork (owner Dayne, Riss verified peer), all locks preserved.

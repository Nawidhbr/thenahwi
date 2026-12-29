# The redesign "Atlas" (design B, chosen by the owner on 1 December 2026)

**The colours in this document are the first ones (ink and blue). Since 29 December 2026 they are "Madrasa green": see
`docs/knowledge-base.md`, "House style", and `global.css`. The layout, the type and the rules below still hold; where it
says `--blue`, read `--accent`.**

The owner chose design B, "Atlas", from three designs on a canvas
(https://claude.ai/artifact/VcHnvFcQ7pGhXM5miMCW6D). The designs are also on disk:
`/home/claude/design-nahwi/project/B-Home.dc.html`, `B-Lesson.dc.html`, `B-Scholar.dc.html` and `B-Entry.dc.html`.
They are HTML with inline styles, so read them as the reference for layout, sizes and colours. Their `{{…}}`,
`<x-dc>` and `<sc-…>` markup belongs to the canvas, not to the site.

It replaces the site's look everywhere: the knowledge base and the study portal alike. The two areas (`data-area` on
`<html>`) no longer differ in style; keep the attribute only if code needs it.

## The look in one line

White ground, deep ink, one blue; a strict grid; thin rules (a 1px ink rule on top of lists and tables, hairlines
between rows); square corners; tables, a timeline and figures where the content is data; photos in black and white.

## The owner's own rules

- **Noto Kufi Arabic for every title and the big names of things**: the logo, every h1–h3, the names of books,
  scholars, paths and sections in lists, tables, cards and the timeline, the big numbers, and every Arabic title. It has
  Latin letters too, so it sets the Latin names as well. Running text stays in Inter. Long vocalised Arabic (a matn, a
  ṭabaqāt paragraph, a lesson's passages) keeps the reading face of the reader's settings, as now.
- **No marks on Latin letters**, anywhere. The middleware (`lib/plain-latin.ts`) already strips them in every locale.
  Keep it so and write new interface text plain: Tabaqat, nahw, sarf, Sibawayh.
- **The sciences as tags in Arabic, in bright colours**: نَحْو in a bright blue, صَرْف in a bright orange, and any
  other science (لُغَة, بَلَاغَة …) in its own clear colour. White text on the colour, at least 4.5:1, in Noto Kufi.

## Tokens (in `global.css`, light and dark)

| Token | Light | Dark | Use |
| --- | --- | --- | --- |
| ground | #FFFFFF | #0B1220 | page |
| soft | #F4F5F7 | #111A2B | bands, side panels, the study portal's ground |
| surface | #FFFFFF | #131D30 | cards and panels on soft |
| ink | #0B1220 | #E8ECF2 | text, the strong rule |
| muted | #5B6474 | #9AA6B8 | secondary text (≥4.5:1 on both grounds) |
| hairline | #E3E6EB | #233046 | row lines, borders |
| line | #CDD2DA | #2E3B55 | input and button borders |
| blue | #0F5E9C | #5AA9E6 | links, the main action, the current item, kickers |
| blue-ink | #0A4572 | #8CC4F0 | link hover |
| blue-soft | #E8F1F8 | #16304D | the selected row, the current lesson |
| nahw | #1D6FE0 | #3B8BF5 | the نحو tag (white text) |
| sarf | #C2410C | #EA6A2A | the صرف tag (white text) |

Keep the old token names working as aliases while you move over, so nothing breaks mid-way; remove an alias once nothing
uses it.

## The rules of the build

- Read `CLAUDE.md`, `docs/architecture.md`, `docs/knowledge-base.md`, `docs/study.md` and `docs/i18n.md` first.
- **Colours only as tokens. Logical properties only** (`margin-inline-start`): every page must work right to left (ar,
  ur, fa). **No inline scripts and no `on…=`.** Interface text only through `t(locale)` and `en.json`; the eight other
  languages get the new keys from the translators afterwards. Missing keys fall back to English.
- **Fonts self-hosted** (Inter as variable woff2, Noto Kufi Arabic as now), so they work offline, in the app and under
  the CSP. No new outside resource.
- **The iPhone and Android apps.** They open the site itself (`store/ios/README.md`). Keep them working:
  - `data-app="ios"` and `data-app="android"` and everything they hide (Paddle, gifts, prices);
  - `viewport-fit=cover`, with the safe areas (`env(safe-area-inset-*)`) on the header, the bottom tab bar and anything
    fixed;
  - the status bar's colour, light or dark, set to match the new white header (`@capacitor/status-bar` and `global.css`);
  - the bottom tab bar on phones;
  - touch targets of at least 44px, and nothing that only works on hover;
  - `e2e/app-ios.spec.ts` and `test/app-ios.test.ts` green.
- **Dark mode** follows the reader's setting, as now. **Every page has one h1.** Diagram labels stay at least 13px.
- **One area at a time.** The foundation comes first, from one agent: tokens, fonts, base type, the header and menu,
  the footer, buttons, tags, tables, and the home page. The page groups follow, each in its own CSS file
  (`src/styles/atlas/<area>.css`, imported from `global.css`), so that agents working at the same time never edit the
  same file.
- **Checks.** Run builds and the dev server only under `flock /tmp/nahwi-gen.lock`, and stop the dev server
  (`pkill -f "astro.mjs dev"`) as soon as you have looked: the machine has 7 GB. Take screenshots with
  `node /tmp/shots/shot.mjs <url> <out.png> <width>` at 1440 and 390 wide, light and dark, ltr and rtl (`/ar/`).
  Never commit; the coordinator runs `npm run check`, commits and pushes.
- **Docs.** Record the change in `docs/decisions.md`. Rewrite the house-style part of `docs/knowledge-base.md`, and
  `docs/study.md` where the portal's look is described. At the end, rewrite the section "House style" in `CLAUDE.md`
  as "Atlas"; the owner asked for this redesign, so the house-style rule there changes with it.

## What phase 1 built (the foundation, 1 December 2026)

### The CSS, one file per part of the site

`src/styles/global.css` holds only the tokens (light and dark) and imports the rules, in cascade order (a later file
wins a tie): `atlas/base.css`, `atlas/chrome.css`, `atlas/kb.css`, `atlas/scholars.css`, `atlas/study.css`,
`atlas/account.css`, `atlas/tools.css`, `atlas/home.css`. Each page group of phase 2 owns one file and edits only that:

| File | Owner | What is in it |
| --- | --- | --- |
| `base.css` | phase 1 (ask before changing) | type, links, buttons, fields, tables, science tags, cards, panels, the shared Atlas patterns, the widgets used everywhere (info tile and pop-up, word pop-up, search marks, source note, translation fold, verse, utilities `u-…`) |
| `chrome.css` | phase 1 (ask before changing) | header, menu, second row, tab bar and menu sheet, settings and account menus, search window, footer, social links, the apps |
| `home.css` | phase 1 | the home page |
| `kb.css` | phase 2, knowledge base | KbHero, KbBand and the `kb-…` frame (head, tabs, sections, body and aside, toc, tables `kb-table`, lists `kb-index` and `kb-link-list`, sources, pager, note, filters, toolbar, select), the library (`lib-…`), handbook pages, catalogue (`cat-…`, `tree`), articles, glossary (`gl-…`), news (`kb-news`), updates, about, contact |
| `scholars.css` | phase 2, scholars | scholars list and page (`kb-people`, `kb-person`, `kb-works`, `kb-places`), generations (`gen-…`), the ṭabaqāt (`tb-…`) |
| `study.css` | phase 2, study portal | paths and levels (`madrasa-…`, `level-…`, `lane-…`), tiles and the path, terms, tests and hearts (`quiz-…`, `option`), tikrār, texts and matn, diagrams (`dg`), lessons (`lesson-bar`, `lesson-layout`, `lesson-nav`, `lesson-box`, `term-rows`, `lesson-pager`, `primer-…`, `fold-card`), comments, moderation, progress, today, reminder, certificate, complete |
| `account.css` | phase 2, account and prices | account page, prices and legal pages, subscribe and support windows, the access note, the App Store window, Paddle's overlay |
| `tools.css` | phase 2 | the conjugation tool (`tasrif-…`) |

The legacy rules were moved into these files unchanged on 1 December 2026 (the order inside each file is the old order);
only the shared parts were rewritten. A new colour is a new token in `global.css` (light and dark): ask the lead, so
two agents never edit `global.css` at once.

### Tokens (`global.css`)

The table above, plus: `--ink-2` (`#3b4453` / `#c3ccd8`, the lead under a title), `--on-blue` (text on a blue fill:
white, ink in dark mode), `--lugha` (`#0f766e`) and `--balagha` (`#7c3aed`) for two more science tags, `--on-tag`,
`--deep`, `--on-deep`, `--on-deep-sub`, `--on-deep-accent` (the ink panel: `#0b1220` in light, `#18253d` in dark, white
text, `#8cc4f0` accent), `--scrim` (behind a window), `--shadow-pop` (the one shadow, under a floating menu or window),
`--wide` (80rem, the Atlas grid), `--radius-l` and `--radius-m` (0). Fonts: `--font-body` (Inter, then the Arabic face
for Arabic-script interface text), `--font-head` = `--font-title` (Noto Kufi Arabic, Latin letters too), `--font-kufi`
(Arabic titles, always Kufi), `--font-arabic` (the reader's typeface: Kufi, or Naskh/Amiri by `data-font`), `--font-kb`
(= body).

- **One deviation from the table**: the science tags keep `#1d6fe0` and `#c2410c` in dark mode too. The table's dark
  values (`#3b8bf5`, `#ea6a2a`) give white text only 3.4:1 and 3.2:1, below the owner's 4.5:1.
- **Aliases** of "Turkoois en koper", until nothing uses them: `--bg` (the ground; `--soft` in the study portal),
  `--primary`, `--primary-ink`, `--red`, `--red-ink`, `--red-fill`, `--on-dark-red` (all the blue), `--on-primary`,
  `--on-red` (`--on-blue`), `--primary-soft`, `--red-soft` (`--blue-soft`), `--header`, `--header-ink`, `--header-sub`
  (the old turquoise panels are now the soft panel with ink text), `--panel…` (the old glass panel is now the ink panel),
  `--glass…` (plain surfaces and hairlines, no blur), `--control-line`, `--control-hover`, `--mark-…` (the logo tile),
  `--sky…`, `--lock`, `--dg-…` (diagrams), `--red-glow`, `--red-halo`, `--bg-glow` (transparent). New code uses the Atlas
  names.
- **The ink panel**: `.panel-deep` sets the colours for anything inside an ink panel (white text, light-blue accent,
  the main action still blue). The legacy `.level-card[data-state="current"]` and `.access-note` share that scope
  (end of `global.css`); a new ink panel uses the class instead of joining the list.

### Fonts

`@fontsource-variable/inter` and `@fontsource-variable/noto-kufi-arabic` (variable woff2, every subset by
`unicode-range`), imported in `BaseLayout`; the Latin files of both are preloaded (`make-og.cjs` draws the share images
with the same two). Atkinson, Bricolage, Literata, Noto Sans and the static Noto Kufi Arabic are no longer loaded, and
their packages were removed on 2 December 2026. Naskh and Amiri (`@fontsource/noto-naskh-arabic`, `@fontsource/amiri`)
stay in `fonts-alt.css` for the settings.

### Classes and components for the page groups

- Layout: `.atlas-wrap` (the 1280px grid with its side padding), `.atlas-section` (56px above), `.section-head`
  (title left, `.more-link` right; `.section-lead` under the title), `.band-soft` (a soft band across the page),
  `.wrap` and `.wrap-wide` as before (BaseLayout's column for pages that are not `bleed`).
- Type: `.kicker` (= `.eyebrow`; `.kb-kicker` is gone since the end round), `.k` (a name or number in the title face), `.kufi` (an Arabic title),
  `.ar` (Arabic in the reader's face), `.lead`, `.muted`.
- Buttons: `.btn` with `.btn-main` (= `.btn-red`), `.btn-outline`, `.btn-ink`, `.btn-small`; `.more-link`. Fields:
  plain `input`, `select`, `textarea` are styled at zero specificity; `.field` (label above), `.search-field` (field and
  button under one ink line).
- Data: `.atlas-table` (cells `.num`, `.end`, `.name`, `.sub`, `td.kufi`; `.table-scroll` around a wide one),
  `.rule-list`, `.figures-row` (dt label, dd number in Kufi), `.facts` (two columns, B-Scholar).
- Sciences: `components/ScienceTag.astro` (`science`, `locale`) in a `.sci-tags` row; `lib/sciences.ts` has the Arabic
  names and the order; their names in the reader's language are `sciences` in the UI dictionaries. The six handbooks
  carry `sciences` in `config/kb-books.json`; the library (`background/library.json`) gives each work its `sciences` (since 6 December).
- Cards: `.card` (square, hairline; `.card-current` with a blue rule at its start), `.link-card` (kicker,
  `.link-card-title`, `.kufi`, `.link-card-sub`, and `.link-card-meta` from `home.css`), `.panel-soft`, `.panel-deep`.
  `.chips`, `.badge`, `.badges` are square now.
- The header (`BaseLayout`): `.site-bar` with `.brand`, `.site-nav` (links with `aria-current="page"`), `.header-tools`
  (`.theme-toggle` is the square tool button), `.nav-study` (the blue study button); the second row is `.study-nav`
  (`.sub-nav` for About). Phones: `.tabbar` (Library, Scholars, Glossary, Study, `.menu-tab`) and the popover
  `#site-menu` (`.menu-sheet`). The current place is blue in the menu, ink on a blue rule in the second row, ink with a
  blue top rule in the tab bar.
- Home (`home.css`): `.home-hero`, `.home-figures`, `.timeline-svg` and `.tl-list` (the timeline as an SVG with its x in
  per cent on wide screens, a list below 900px), `.home-book-list` (the handbooks table; on phones each row a block),
  `.home-path-list`, `.home-tabaqat`, `.home-news`.

### The apps

- The header is white with a hairline, sticky, in both areas; the iPhone app moves it down by the status bar and paints
  the strip behind the clock in the header's colour (`--app-status-bg` from `lib/app-ios.ts`, which also sets the
  clock dark over the white header and light over the dark one; `e2e/app-ios.spec.ts` checks both).
- `theme-color` is `#ffffff` / `#0b1220` (`BaseLayout`, the manifest); `store/android/README.md` now asks for those
  colours when the Android package is made.
- The tab bar and the menu sheet keep clear of the home indicator and the notch (`env(safe-area-inset-*)`); in the
  iPhone app the body keeps its bottom padding for the tab bar (the old rule reset it). Tools, tabs, menu rows and
  switches are at least 44px; `@media (pointer: coarse)` raises chips and small buttons to 44px. Nothing works only on
  hover.
- `data-app="ios"` / `"android"` hide what they hid (`chrome.css`, the end).
- `store/ios/www/offline.html` (and `make-assets.mjs`, which writes it) have the Atlas colours; they reach the app with
  the next `npx cap sync ios` and build.

## What is left, per area (phase 2)

Every page reads well with the new tokens in light and dark, left to right and right to left, and fits a 360px phone
(`npm run check` passes), but outside the home page and the frame the layouts are still those of "Turkoois en koper":

- **Knowledge base (`kb.css`)**: KbHero (a photo beside a soft panel) and KbBand become Atlas heads (B-Scholar: a soft
  band with crumbs, h1, the Arabic, the lead and `.facts`, the photo beside it, not behind); `.kb-wrap` (1180px) →
  `.atlas-wrap`; lists of rows (`kb-row`, `kb-link`, `kb-lib-row`) → `.atlas-table` or `.rule-list`, with science tags
  where the data has them; the library as a table (period, author, died, kind, science); the handbook page and its
  catalogue; articles (`kb-body`, `kb-aside`, `kb-toc`); the glossary list and entry; news (`news-tabs`), updates
  (rotated-square markers), about and contact (`.field`). The square-Kufic numbers and the tiles are the old house sign
  for steps: Atlas uses numbers and rules.
- **Scholars (`scholars.css`)**: the scholar page as B-Scholar (works as a table with tags, the life, the aside of link
  cards "In the ṭabaqāt" and "Taught on The Nahwi"); the scholars list; the generations page (`gen-…`, its tiles); the
  ṭabaqāt overview, book and entry as B-Entry (the kicker "Entry 224 of 2,205" in Kufi, the paragraphs between hairlines
  under an ink rule with the page above each, outlined previous and next, the aside with facts and a soft "Scholar page"
  card).
- **Study portal (`study.css`)**: lessons as B-Lesson (the list of lessons at the side with the current one in
  `--blue-soft` and a 3px blue rule at its start; white cards on the soft ground; the text in the reader's face; word by
  word in bordered boxes; "Check yourself" with bordered answers; the terms aside; the tikrār box as `.panel-deep`).
  B-Lesson's own top bar (breadcrumb and "1 / 35" with a progress bar) goes under the site header, which stays the same
  (the owner's rule for this redesign: one header for both areas). Also the study page (madrasa cards, levels, lanes),
  tiles, tests and hearts, tikrār, texts, diagrams (redraw with plain lines, the focus blue), progress, certificate,
  comments, moderation. Left over from the glass: a few hard-coded radii (`.tile`, `.option-key`, `.part-toggle`,
  `.chapter-toggle`, `.check`, `.progress-bar`; `.cat-filters` fields in `kb.css`) and `drop-shadow` filters on diagram
  shapes (their colour is transparent now).
- **Account (`account.css`)**: the account page (soft panel beside the form), prices (the soft hero, the plans under an
  ink line), legal pages, the subscribe and support windows, the access note (ink panel).
- **Tools (`tools.css`)**: the conjugation tables as `.atlas-table`.
- **Everywhere, at the end** (done in the end round, below, except where it says otherwise): remove the aliases nobody
  uses; rewrite "House style" in `CLAUDE.md` as "Atlas" (and its line on copper under white text); the eight other
  languages translate the new keys (`nav.menu`, `sciences`,
  `kb.home.figures…pathMeta…tabaqatAll`); the share images (`make-og.cjs` still draws the turquoise panel and copper
  tile) and the store screenshots (`public/screenshots/`) are made again; the owner decides whether the favicon, the
  PNG icons and the app icons change from the copper tile to the ink tile, and the iPhone app's launch screen
  (`#0a0a0a`) and notification colour (`#c8102e`, The Mantiqi's red) in `store/ios/capacitor.config.json`.
- Known, not changed: the middleware strips the marks of every Latin letter the page's language does not have, so the
  language names in the settings menu and the footer read "Turkce" and "Francais" on an English page (the owner's rule
  "no marks anywhere"; on the Turkish and French pages they are right).

## Phase 1: done / next

Done (1 December 2026, not committed):

- tokens light and dark with the old names as aliases (`global.css`); Inter and Noto Kufi Arabic self-hosted as
  variable fonts, titles and names in Kufi; the base (`atlas/base.css`); header, second row, phone tab bar and menu
  sheet, settings and account menus, search window, footer (`atlas/chrome.css`, `BaseLayout.astro`); the home page as
  B-Home with the site's data (`pages/[locale]/index.astro`, `atlas/home.css`, new keys in `en.json` under
  `kb.home`, `nav.menu`, `sciences`); `ScienceTag.astro`, `lib/sciences.ts`, `sciences` in `kb-books.json`;
- the apps: status bar from the white or dark header, `theme-color`, safe areas, 44px targets, the iPhone app's offline
  page; the status-bar test changed to the new look (`e2e/app-ios.spec.ts`);
- the legacy rules split into the area files, unchanged except corners, glows and white-on-turquoise lines;
- docs: `decisions.md`, `knowledge-base.md` (home, house style), `study.md` (the portal's look), `architecture.md`
  (fonts, styles), this file;
- `npm test -w @nahwi/web` and `npm run check` pass (11,983 pages, 161 Playwright tests).

Next: phase 2, one agent per file of the table above (kb, scholars, study, account with tools), each reading B-Scholar,
B-Entry or B-Lesson; then the end of the list "Everywhere, at the end".

## Phase 2 — the account and the tools: done / next

Done (1 December 2026, not committed; `atlas/account.css`, `atlas/tools.css`, after B-Home's tables, buttons and soft
band). Only the look changed: what is sold, the prices, the Paddle and RevenueCat calls and what `data-app` hides are
as they were.

- **Account page**: the soft panel beside the form, its text on the Atlas grid under the logo (the panel bleeds to the
  edge of the page); what an account gives as a list under an ink rule with a blue check before each line; signed in,
  the initial on an ink square under an ink rule. The form: Google and Apple outlined, the "Code by email / Password"
  bar with the chosen half blue-soft on a blue rule, fields with the label above, the main action a square blue button,
  the other actions blue links of 44px; the progress as two figures (`<dl>`, label above, the number in Kufi); each later
  part (access, code, password, data) under an ink rule; messages with an amber or green rule at their start.
- **Prices**: a soft band with crumbs, kicker, h1 and lead (`.price-hero`, B-Scholar's head); the three levels side by
  side under an ink rule with hairlines between them, plan names and prices in Kufi, what each gives as hairline rows
  with a blue check, full access on the soft ground under a 3px blue rule; the two parts below each under an ink rule;
  the questions as rows that open with a blue +/−.
- **Legal pages** (terms, refunds, privacy): `bleed` now, the same soft band (`.legal-head`: crumbs, h1, the date or the
  lead), then the text in a reading column with each part under a hairline (`.legal`).
- **Windows** (subscribe, support, App Store): square, a hairline and `--shadow-pop`, the soft panel beside the steps;
  the plans as bordered answers (B-Lesson), the chosen one blue-soft with a 4px blue rule at its start; the close button
  44px; on phones a sheet from the bottom whose last line keeps clear of the home indicator
  (`env(safe-area-inset-bottom)`), the close button at the sheet's top corner.
- **Access note**: an ink panel, now with the class `.panel-deep` itself; the kicker light blue, the title in Kufi, the
  main action blue, the other links white.
- The components use the base classes `.crumbs`, `.kicker` and `.atlas-wrap` instead of `kb-crumbs`, `kb-kicker` and
  `kb-wrap`, so they no longer depend on `kb.css`.
- **Conjugation tool** (`pages/en/tools/tasrif.astro`, `bleed`): a soft band with the crumbs, the h1, its Arabic in Kufi
  under it, the lead and the form (three fields with the label above; root and pattern side by side on a phone); then
  one table per tense in a grid of four, three, two or one: the title above an ink rule, hairlines between the rows,
  the person with its pronoun in muted text, the form at the end of the row (a span of its own, so the cell keeps the
  page's direction). A missing form is a muted note, not Arabic. The script's own caption "naṣb" is written "nasb" (the
  bundled script does not pass through the middleware). The old checker rules (`.checker`, `.row`, `.premise`, `.result`,
  The Mantiqi's syllogism form) were used only by this page and are gone; the missing spaces before the glossary links
  in the note are fixed.
- `docs/accounts-payments.md` describes the new look (account page, prices and windows, legal pages).
- Checked: `npm test -w @nahwi/web` (146 tests); a normal build, `check-site.mjs` (12,253 pages, 0 errors), Playwright
  `layout.spec` for the account, prices, terms and tool pages (desktop, phone, 360px), `account.spec`, `app-ios.spec`,
  `tools.spec` (23 passed, 3 skipped); screenshots at 1440 and 390, light and dark, `/en/` and `/ar/`.
- `npm run check:payments` stops before it checks anything: `scripts/check-payments.mjs` still looks for The Mantiqi's
  al-Kātī (`dist/en/study/kati`). A copy pointed at al-ʿIzzī (outside the repository) passes every check of the prices,
  the subscribe window, Paddle's checkout, the hearts refill, the access note, the Android app and the iPhone app's App
  Store window; its three failures are the script's own Mantiqi leftovers (an exact `class="lockable"`, the page
  `/en/scholars/abhari/`, al-ʿIzzī's first lesson locked by the order of lessons for a paid reader).

Next: the script `check-payments.mjs` made The Nahwi's (the coordinator's: it is outside this area); the eight other
languages need no new keys from this area (no interface text was added).

## Phase 2 — the study portal: done / next

Done (1 December 2026, not committed; `atlas/study.css`, `components/study/`, the study pages, after B-Lesson). Only
the look changed: the study rules (`lib/progress.js`), the scripts, `routes.ts`, offline and `study-data.js` are as they
were; no new page type.

- **Lessons as B-Lesson** (`components/study/LessonFrame.astro`, new, used by `PrimerLesson` and `TrackLesson`; the
  pages are `wide` now): a white bar under the site header (study portal / path and level / the book in bold; "3 of 35"
  with a 140px `<progress>`), then the lessons of the book at the side (the parts, the current part open as a `.path`,
  the page in `--blue-soft` with a 3px blue rule at its start; states and stars from `settings-menu.js` as on a book's
  page), the lesson in white cards (the head with "Lesson n", the book's science as its Arabic tag, the title, its
  Arabic in Kufi, then the text of the book in the reader's face, large; the explanation with its examples as bordered
  boxes; exercises; the test; "Previous lesson" outlined and "Next lesson: <name>" blue once passed; the conversation),
  and the aside ("Terms in this lesson": transliteration, Arabic in Kufi, meaning, under an ink rule; the tikrār box as
  an ink panel leading to the practice page). From 760px two columns (the list of lessons under the lesson); on phones
  one column in the order lesson, terms, exercises and test, way on, conversation, tikrār, list. The notes (preview,
  access, lock) stand above the lesson; the lesson parts each sit in a `<div class="lockable">` with no box
  (`display: contents`), so `class="lockable"` and the structured data's `.lockable` stay as they were.
- **The study page**: the madrasa cards white with a hairline, the photo beside the text, the chosen one with a blue rule
  at its start; each level under an ink rule with its number in a square; the lanes under their science tags
  (`ScienceTag`, صَرْف / نَحْو) with name and lead; the current level the ink panel; a locked level or a book in
  preparation a dashed quiet line (an empty number is not drawn); the window of a locked level square with an ink rule
  and `--shadow-pop`. In Arabic the path's Arabic name and the lane's name are not repeated.
- **Lists of lessons and terms** (`.path`): rows under an ink rule with hairlines, the number in the title face, the
  Arabic in Kufi, stars in blue from two; current in the soft blue with the blue rule, locked muted with a lock. `.tile` is
  a square now (outlined, ink when filled, blue for the current), not a rotated tile; `BookCatalogue` (kb) uses it too.
- **A book's page** (`PrimerBook`, `TrackLevel` `wide`; `TermsBook`): the kicker with the science tag, the Arabic title
  in Kufi, h1 with the author, the lead, the facts as figures under an ink rule, the parts as white cards two side by
  side. Al-Mabadi's parts and chapters fold under ink rules, the toggles square 44px.
- **Tests and hearts**: the start a soft panel with the main button ("Start the test −1 ♥"); answers bordered with the
  letter in a square, right green and wrong red (the only red), a question's rule stays a hairline; the result a soft
  panel under an ink rule, stars in blue, the score in Kufi; hearts blue, spent ones muted outlines.
- **Tikrār, texts, progress, certificate, comments, moderation**: square and hairlined; the practice steps as numbers
  under an ink rule; the sticky bar of the practice page now stays below the sticky header (104px, 112px from 901px,
  plus the status bar in the iPhone app); texts' Arabic titles in Kufi at the start of the line; progress figures under
  an ink rule, the current book blue-soft with a blue rule, the 30 days as squares; the certificate framed in ink;
  moderation tabs as the second row's tabs. Touch targets of 44px for the folds, toggles, "Model answer", the help and
  comment links.
- **Diagrams**: square boxes with a 1px line (`rx` removed in `Diagram.astro` and `LessonFigure.astro`), plain 1px
  lines, no shadows, the focus blue-soft with a blue line and blue-ink text, on a soft pane with a hairline.
- Fixed on the way: Mantiqi leftovers in the portal's files (al-Mabadi's page showed إِيساغُوجِي, the certificate's Arabic author
  al-Abhari); the study page's first sentence of a summary no longer stops at "(d."; `primer.textLead` no longer
  promises Google Translate.
- New keys in `en.json` under `lesson` (nav, allLessons, previous, nextLesson, termsHere, tikrar, tikrarBody,
  tikrarGo), for the translators.
- `docs/study.md` describes the new look (the study page, the frame of a lesson, diagrams, examples, progress, hearts).
- Checked: `npm test -w @nahwi/web` (150 tests); with the dev server: no page of the portal scrolls sideways at 360 or
  1440 and none has a script error (17 pages in en, ar, ur); screenshots in `/tmp/study-shots/` (`f-…`, `r1-…`–`r3-…`):
  1440, 800 and 390, light and dark, `/en/` and `/ar/`, the iPhone app (`?source=ios`), a locked lesson, a preview, a
  test in progress and its result, the window of a locked level.

Next: the term page (`pages/[locale]/terms/[slug].astro`, the lessons of al-Mabadi) still has its own frame, now only
restyled (`.card-current`, `.term-hero`): it could use `LessonFrame` too; the complete page, the practice page and the
text pages are restyled through `study.css` only. A full build and the Playwright specs (`learning`, `layout`,
`app-ios`, `comments`) are for the coordinator's `npm run check`.

## Phase 2 — the scholars and the ṭabaqāt: done / next

Done (1 December 2026, not committed; styles in `atlas/scholars.css`, the heads are the knowledge base's KbHero):

- **A scholar** (`scholars/[slug].astro`) as B-Scholar: KbHero with the roles as kicker, the name, the Arabic, the
  summary and the full name, and the facts (died, place, from, school linked to the generations); the works as a table
  (work, kind, science, Arabic at the row's end), a work linked to its page and tagged with its sciences when a handbook
  or library book by him has the same Arabic title (`workSciences`); the life, the uncertain (a soft panel), "Written on
  his works" as a table, the reception, the sources under an ink rule; the aside as cards: "In the ṭabaqāt" link cards,
  "Taught on The Nahwi", the school, his places down an ink line with blue dots, his books. On a phone the tables
  become blocks.
- **The scholars** (`scholars/index.astro`): KbHero with the photo, the generations and the two books as link cards,
  the filters (the knowledge base's `.kb-toolbar`), then each century under an ink rule, a row per scholar (the name a
  link over the whole row, the year, roles and summary, the full Arabic name at the end, his ṭabaqāt entries as small
  outlined links).
- **The generations** (`scholars/generations.astro`): the intro beside a soft panel (the ṭabaqāt works, two outlined
  buttons to the two views); al-Zubaydī's lists under an ink rule, each generation a row with its number in Kufi (the
  rotated tiles are gone), each name with its Arabic and, on one line under it, year, city, entry, his ṭabaqāt entries
  and his books; the later schools and the centuries in columns under ink rules.
- **The ṭabaqāt overview** (`tabaqat/index.astro`): the two books as a table (book with Arabic and summary, author,
  order, print, entries), blocks on a phone.
- **A book** (`tabaqat/[book]/index.astro`): KbHero with photo and facts (author, died, printed, entries); our
  introduction beside the print's details; folds with an ink rule and a plus; the Nuzha's entries as rows by century.
  **The Bughya is split**: its book page (3.1 MB of HTML before) is now 107 KB: the index of its 30 sections (letter,
  transliteration, Arabic, entries, numbers) and a search of all 2,205 entries (`scripts/tabaqat-search.js`, reading
  `/<locale>/tabaqat/bughya/entries.json`, 0.7 MB, 147 KB gzipped, only when the reader searches; first 100 matches,
  marked with `window.__hl`; `#century=c9` kept). Each section has a page, `/tabaqat/bughya/section/<n>/` (at most
  0.5 MB: Bab al-Muhammadin, 529 entries): the letters as square links, its rows with a search and a century dropdown,
  previous and next. The parts after the entries (the lists of kunyas and nisbas, the chapter of hadiths: 0.8 MB of the
  old page) have a page each, `/tabaqat/bughya/appendix/<id>/`. Every entry keeps its address; `#s3`, `#section=s3`
  and `#kuna` on the book page lead to the new pages. Section names: `bookSections` in `lib/tabaqat.ts` (with their
  transliteration and the index letter, as data).
- **An entry** (`tabaqat/[book]/[id].astro`) as B-Entry: crumbs (with the section), "Entry 224 of 2,205" in Kufi
  (linked to its row in its section), the name, the Arabic heading; `TabaqatParagraphs` no longer borrows the lesson
  classes: paragraphs under an ink rule, between hairlines, the page above each (linked to the scan) with the copy
  button, our English shown under the Arabic (decisions 2026-12-01); outlined previous and next; the aside with the facts
  (died, place, pages of the print, section), the soft "Scholar page" card, the other book's entry and the note on the
  print. Number ranges stay left to right in Arabic, Urdu and Persian (`ltrRun`, `rangeVars`).
- Interface text: new keys in `en.json` under `kb.scholar` (died, place, from, work, kind, science, arabic, by,
  inTabaqat, entryCard, taught), `kb.tabaqat` (sectionN, partN, sectionsTitle, sectionsLead, searchBook, searchMore,
  searchOffline, prevSection, nextSection, sectionLead, entries, numbers, range, rangeOne, printPages, died, place,
  scholarPage, printNote), `kb.tabaqat.overview.columns`, `kb.tabaqat.bughya` (sectionTitle, sectionDescription,
  appendixTitle, appendixDescription): for the translators. No longer used: `kb.tabaqat.bughya.entriesTitle`,
  `entriesLead`, `allSections`.
- Tests: `e2e/tabaqat.spec.ts` (the Bughya's search by name, Arabic and century; the old addresses; a section's filter;
  an entry's way back to its row). Checked: `npm test -w @nahwi/web` (146), a build (12,316 pages), `check-site.mjs`
  (0 errors, 0 warnings), Playwright `tabaqat.spec`, `app-ios.spec`, and `layout.spec` and `tools.spec` for the
  scholars and ṭabaqāt pages on desktop, phone and 360px (39 passed, 2 skipped). Screenshots at 1440 and 390, light
  and dark, `/en/` and `/ar/` (`/tmp/sch/`).
- Docs: `knowledge-base.md` (scholars, generations, ṭabaqāt), `architecture.md` (a long list on pages of its own),
  `decisions.md` (the Bughya's split; the English shown on an entry).

Next: the translators' keys above; an entry in `config/updates.ts` once this is live ("The Bughya by section"); the
language menu of a Bughya entry in another language could lead to its section's page instead of the book's
(`englishOnlyFallback` in `i18n/index.ts`, outside this area).

## Phase 2 — the knowledge base: done / next

Done (1 December 2026, not committed; `atlas/kb.css` rewritten, after B-Scholar's head and B-Home's tables). Only the
look and the layout changed: the content, the addresses, the filters and their hash, the search marks and the scripts
are as they were.

- **The head** (`components/KbHero.astro`), used by every knowledge-base page and by the scholars' and ṭabaqāt pages: a
  soft band with the crumbs (blue links), a blue kicker, the h1 in Kufi (up to 52px), its Arabic under it (Kufi, muted,
  at the start of the line), the lead, and facts in two columns under an ink rule (`facts` prop, or `<dl class="facts"
  slot="facts">`, rendered first so an empty slot leaves no column; `.facts-wide` spans both). The photo is optional:
  with one it stands at the end of the band as tall as the text (the facts then under the text), without one the facts
  stand beside the text (B-Scholar). On phones the photo comes last at 2:1. `KbBand` is the same soft band with a photo
  at its end (no page uses it now).
- **The frame**: `.atlas-wrap` everywhere (`.kb-wrap` kept as its alias for pages that still use it); sections with the
  title at the start and the Arabic heading muted at the end (`.kb-head`; the Arabic keeps the page's direction as a
  box, so it stays at the end when it wraps on a phone); the body (`.kb-body`, 46rem) beside its aside of link cards and
  lists; contents numbered under an ink rule; sources under an ink rule; previous and next outlined (`.kb-pager`); notes
  on the soft ground with a blue rule (`.kb-note`); the filters a search field under an ink line beside square
  dropdowns whose chevron is a mask (it points down in both directions), a chosen one blue-soft; `.kb-table` turns an
  `.atlas-table` into blocks on a phone; `.kb-index` (numbered articles), `.kb-link-list`, `.kb-century`, `.kb-chip`.
- **Library** (`books/index.astro`): one table by century (work, author, died, kind, science, Arabic) built from list
  items, because `scripts/scholars-filter.js` hides `li`; the whole row is the link; the six handbooks with a blue rule
  at their start. The sciences come from `lib/work-sciences.ts` (new; `test/work-sciences.test.ts`; the scholar page
  uses it too). **Handbook page**: the facts in the head (full title, author, died, science, catalogue), a row of links
  to its parts, "Taught on The Nahwi" as a table, articles numbered, the commentaries and the scholars as tables, the
  catalogue as figures with its button. **Library book**: the facts in the head (the author line under the title is
  gone, the facts carry it), what was written on it as a table, the other works as a list, link cards at the side.
  **Catalogue**: plain fields, the tree under an ink rule with thin lines, square labels; the tile before the matn's
  title is gone (a "matn" kicker instead); a dimmed item is greyed with `--muted`, not opacity.
- **Articles**, the two section pages, **glossary** (a table by letter, `.gl-…`; its e2e selector is now `.gl-list li`),
  the **glossary entry** (examples under an ink rule, a lesson card, related concepts and handbooks as lists with their
  Arabic), **news** (the head's button, the date in a column), **updates**, **About** and **contact** (now `bleed`, with
  the head without a photo; About's people at the side, contact's address on a soft panel).
- `kb.css` no longer overrides `.kufi` (weight and line height now from `base.css` on every page) nor `.field` (the
  account's fields follow `base.css`: a 1px line). Its unused legacy rules are gone (rows with photos, the old cards,
  `news-tabs`, `kb-latest`, `kb-cta`, the glossary's old list, the rotated update markers).
- `home.css`: the home page's handbooks table set its Arabic cells (right-to-left boxes) to the left under a right-hand
  head; they keep the page's direction now and stand at the end in both directions.
- New keys in `en.json`: `kb.columns` (the column heads) and `kb.books.taught`; the eight other languages get them from
  the translators.
- `docs/knowledge-base.md` describes the pages and the knowledge-base frame.
- Checked: `npm test -w @nahwi/web` (150 tests, 4 of them new); Playwright `layout.spec` (desktop, phone, 360px) for the
  library, handbooks, library books, articles, curricula, glossary, news, updates, About, contact, scholars and ṭabaqāt,
  the glossary, contact and news tests of `learning.spec` and `tools.spec`, against the dev server (the glossary test
  fails there only on the dev toolbar's own h1s); screenshots at 1440, 390 and 360, light and dark, `/en/` and `/ar/`.
  Not run: a full build and `npm run check`.

Next: `BookStructure.astro` (the parts of al-Mabādiʾ in the study portal) still shows its rotated tile, styled in
`study.css`; it changes with the study portal's tiles. The library's empty science cells were filled on 6
December by a `sciences` field in `library.json`.

## End round: done / left

Done (1 December 2026, not committed), the loose ends of the phase agents:

- **Correctness**: `scripts/check-payments.mjs` is The Nahwi's: it reads the built study data and takes the free book,
  the previews and a paid book that opens right after al-Mabādiʾ (Mīzān al-ṣarf), matches
  `class="lockable"` among other classes, opens a Nahwi scholar (Sībawayh) and first checks that the build has the
  paywall on. The Arabic author of al-Mabādiʾ is the site's Arabic name (`matnAuthor` in `lib/localize.ts`), no longer
  al-Abharī (book lists, texts, certificate); The Mantiqi's examples in comments are gone. `privacy.stats` names what the
  site does now (Vercel Web Analytics, the fonts from the site, The Mantiqi's news feed read in the browser) instead of
  the "Google Translate" buttons, and the settings kept in the browser name the calendar and the language of the
  translations. A ṭabaqāt entry's Gregorian year is honest (`honestDied` in `lib/kb.ts`, `test/tabaqat-dates.test.ts`:
  the scholar page's year for the same Hijri year, else "672/1273–74"). The scholars' filter hides a group by its
  rows (`:is(li, tr)[data-q]`). From a Bughya entry another language leads to the entry's row on its section page
  (`langFallback` of `BaseLayout`). On ar, ur and fa pages an apostrophe at the edge of a Latin name stays with it
  (`lib/rtl-latin.ts` from the middleware, `<bdi>` in the Bughya search's rows). The city of a print is a key in the UI
  dictionaries (`places`, `placeName` in `lib/localize.ts`): the ṭabaqāt overview, book, entry and appendix pages, the
  scholar page's entry card, the source notes and a primer's text edition.
- **The look**: `.atlas-table td.kufi` keeps the page's direction (base.css; the home page's own rule is gone); the
  info tile is a square; `.card-current` has only its blue rule at the start; the term pages (al-Mabādiʾ's lessons) use
  `LessonFrame` (the way back, n of 27, the chapters at the side with the current one open, the tikrār box), their
  content and scripts unchanged; `.kb-kicker` is `.kicker`; the account's fields checked with `.field`. Removed as
  unused (checked in `src`, `store` and the built pages): the aliases of "Turkoois en koper" in `global.css` (`--bg`
  and `--mark-…` stay, as the page's ground and the logo's square), `.access-note` in the ink panel's list, `--font-kb`,
  `--font-sans`, `.kb-wrap`, `.kb-overview`, `.kb-facts`, `.kb-aside-dark`, `.kb-century`, `.kb-chip(s)`, `.kb-figcap`
  and 33 `u-…` utilities.
- **Docs and rules**: "House style" in `CLAUDE.md` is Atlas (and the token line names `--blue`/`--on-blue`);
  `decisions.md` has the knowledge base's look, the honest Gregorian years and the apostrophes on right-to-left pages;
  `config/updates.ts` has the new look (2026-12-01).
- **Share images**: `make-og.cjs` draws Atlas (white panel, ink logo, Kufi for the Arabic name, Inter, a thin ink rule,
  the address in blue; the photo in black and white); the 19 images are made again, `default.jpg` from the home page's
  photo (`painted-vault-allah`, which had none before).

Done (2 December 2026, not committed), the leftovers:

- **Copying a translation in another language**: its button (`Translation.astro`) has no `data-copy`, which the
  middleware served with the page's letters ("gore" for "göre" on /en/), but `data-copy-shown`: `scripts/copy-text.js`
  copies the text its block shows (`.seg-en`); the English block keeps `data-copy` (its text without the word
  pop-ups). Tested in `e2e/tools.spec.ts`.
- **Language names in an English sentence** carry their `lang` (and `dir` for Arabic script), so "Türkçe" keeps its
  letters: the source note's list of translations (`primerSource` in `lib/sources.ts`, HTML) and the update of
  2026-11-27 (`config/updates.ts`; an update's `body` is set as HTML now).
- **Fonts**: the packages nothing imports are gone (`@fontsource/atkinson-hyperlegible`, `bricolage-grotesque`,
  `literata`, `noto-sans` and the static `noto-kufi-arabic`; Inter and Noto Kufi Arabic come from
  `@fontsource-variable`, Naskh and Amiri stay for the settings).
- **Logical CSS** (`atlas/study.css`): an Arabic name pushed to the end of a row (a term's head, a part's head, the
  tikrār rows) keeps the page's direction in its box (`direction: inherit`, its Arabic `unicode-bidi: plaintext`) and
  takes `margin-inline-start: auto`, without a rule for right-to-left pages (on a phone in Urdu or Persian a part's
  Arabic now stands under its title, as in English, no longer at the far end); the Arabic of a term on its own line in
  a list of lessons likewise (`text-align: start`, `padding-inline-start`); `.seg-ar` and `.text-ref .ar` align to
  their own `start`. What still names a side: the iPhone app's safe areas (`chrome.css`), which are physical.
- **Tests of level 2** (`e2e/learning.spec.ts`) run again, on al-Amthila (the Ottoman path's first ṣarf book, open
  once every term is passed) and al-ʿIzzī for level 3; the way on after a passed lesson is the pager's "Next lesson".
- **Interface keys**: 57 of the 98 candidates removed from all nine dictionaries (with the rest of `kb.news.kinds`);
  the other 41 are read through data (`books_meta`, the glossary's categories, the generations' lists and schools,
  the library's languages, the ṭabaqāt's order, the madrasa traditions, the contact topics) or by the iPhone app's
  `make-assets.mjs` (`app.offline…`, `app.retry`).

Left: nothing of this round. The app icons, the launch screen, the notification colour and the store screenshots
were done on 2 December ("Apps and icons" below); the library's sciences per work followed on 6 December.

## Apps and icons: done / left

Done (2 December 2026, not committed), after the owner allowed the icons, the iPhone app's launch screen and its
notification colour to change:

- **One mark for every icon**: the header's mark (an ink square with the letter nūn in white, as BaseLayout's
  `.brand-mark` draws it in light mode), drawn once in `apps/web/scripts/make-icons.mjs` (sharp only) with the colours
  read from the tokens of `global.css`. The letter is fitted to a 16-pixel grid (every edge on a multiple of 32 in the
  512 box; strokes a little heavier than the header's), so the favicon is sharp at 16 and 32 pixels; the header, the
  certificate and the share images keep their own drawing, and the script stops if the header's mark changes. Square
  corners and full bleed everywhere (iOS and Google Play round the corners themselves). It writes `public/favicon.svg`,
  `public/icons/apple-touch-icon.png` (180), `icon-192.png`, `icon-512.png` (also the logo in the structured data and
  the Google Play icon), `icon-maskable-512.png` (the letter at 80%, inside the safe circle of 40%), and the iPhone
  app's `AppIcon-512@2x.png` (1024, opaque).
- **The iPhone app's launch screen**: `Splash.imageset` is the mark (256 of 2732) in the middle of the white ground, and
  in dark mode (a dark variant in its `Contents.json`) on `#0b1220` as the dark header draws it (a light square, the
  letter dark); under it the new `SplashBackground.colorset` (white, `#0b1220` in dark mode), which
  `LaunchScreen.storyboard` now uses instead of the system background. `SplashScreen.backgroundColor` (`#0a0a0a`) is
  gone from `capacitor.config.json`: the plug-in takes one colour for both modes, so the launch screen's own colour
  stays. `ios.backgroundColor` stays `#ffffff` (the header).
- **Notification colour**: `LocalNotifications.iconColor` is `#0f5e9c` (was The Mantiqi's `#c8102e`); the plug-in uses
  it on Android only. There is no Android equivalent: the Android app (a Trusted Web Activity) sends no notifications.
- **The offline page** (`store/ios/www/offline.html`): its mark was still the copper tile (`--red: #c2410c`); now the
  header's mark (ink, light in dark mode), and it has all nine languages (the file had last been made before the
  translations). `make-assets.mjs` writes only `www/` now; the icon and launch image moved to `make-icons.mjs`.
- **Manifest**: `theme_color` and `background_color` stay `#ffffff` (the white header); its text is plain (sarf, nahw,
  tikrar), as the middleware served it already.
- **Screenshots**: `apps/web/scripts/make-screenshots.mjs` makes them from the built site (the same pages as before:
  home, study, the term al-kalam, the conjugation tool, progress, the glossary's al-masdar, Ibn Malik), as a reader some
  weeks in (al-Mabadi passed on the Indian path, five lessons due, a test on most days), with no request outside the
  build: the manifest's `public/screenshots/` (three 540×960, two 1280×720), `store/android/screenshots/` (seven
  1080×1920, two 1280×720; `?source=android`), `store/android/feature-graphic.png` (1024×500, in Atlas) and, new, the App
  Store's `store/ios/screenshots/` (seven iPhone 6.9" at 1320×2868 and seven iPad 13" at 2064×2752; `?source=ios`).
  Taken from the build of 1 December (the live site).
- Docs: `store/ios/README.md` ("The look"), `store/android/README.md`.
- Checked: `npm test -w @nahwi/web` (164 passed); `e2e/app-ios.spec.ts` (6 passed, 1 skipped); the manifest loaded
  through Vite, its icons and screenshots at the sizes it states; the offline page light and dark, left to right and
  right to left.

Left: the iPhone app needs a new build on the owner's Mac and a new version in the App Store for the icon and the launch
screen (`store/ios/README.md`, "The look"); the Android package, when it is made, takes the new icons from the
manifest. The Play listing (`store/android/listing/en.md`) is written without marks, and `docs/setup-new-site.md` (step 11) names
`make-icons.mjs` and `make-screenshots.mjs` (2 December).

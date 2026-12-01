# The redesign "Atlas" (design B, chosen by the owner on 1 December 2026)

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
| `kb.css` | phase 2, knowledge base | KbHero, KbBand and the `kb-…` frame (rows, links, aside, body, toc, sources, pager, filters, toolbar, select), the library (`lib-…`), handbook pages, catalogue (`cat-…`, `tree`), articles, glossary list, news (`kb-news`, `news-tabs`), updates, about, contact |
| `scholars.css` | phase 2, scholars | scholars list and page (`kb-people`, `kb-person`, `kb-works`, `kb-places`), generations (`gen-…`), the ṭabaqāt (`tb-…`) |
| `study.css` | phase 2, study portal | paths and levels (`madrasa-…`, `level-…`, `lane-…`), tiles and the path, terms, tests and hearts (`quiz-…`, `option`), tikrār, texts and matn, diagrams (`dg`), lessons (`lesson-hero`, `primer-…`, `fold-card`), comments, moderation, progress, today, reminder, certificate, complete |
| `account.css` | phase 2, account and prices | account page, prices and legal pages, subscribe and support windows, the access note, the App Store window, Paddle's overlay |
| `tools.css` | phase 2 | the conjugation tool (`tasrif-…`) and the old checker form |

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
`unicode-range`), imported in `BaseLayout`; the Latin files of both are preloaded. Atkinson, Bricolage, Literata and
Noto Sans are no longer loaded by the site (their packages stay: `make-og.cjs` uses Literata for the share images).
Naskh and Amiri stay in `fonts-alt.css` for the settings.

### Classes and components for the page groups

- Layout: `.atlas-wrap` (the 1280px grid with its side padding), `.atlas-section` (56px above), `.section-head`
  (title left, `.more-link` right; `.section-lead` under the title), `.band-soft` (a soft band across the page),
  `.wrap` and `.wrap-wide` as before (BaseLayout's column for pages that are not `bleed`).
- Type: `.kicker` (= `.eyebrow`, `.kb-kicker`), `.k` (a name or number in the title face), `.kufi` (an Arabic title),
  `.ar` (Arabic in the reader's face), `.lead`, `.muted`.
- Buttons: `.btn` with `.btn-main` (= `.btn-red`), `.btn-outline`, `.btn-ink`, `.btn-small`; `.more-link`. Fields:
  plain `input`, `select`, `textarea` are styled at zero specificity; `.field` (label above), `.search-field` (field and
  button under one ink line).
- Data: `.atlas-table` (cells `.num`, `.end`, `.name`, `.sub`, `td.kufi`; `.table-scroll` around a wide one),
  `.rule-list`, `.figures-row` (dt label, dd number in Kufi), `.facts` (two columns, B-Scholar).
- Sciences: `components/ScienceTag.astro` (`science`, `locale`) in a `.sci-tags` row; `lib/sciences.ts` has the Arabic
  names and the order; their names in the reader's language are `sciences` in the UI dictionaries. The six handbooks
  carry `sciences` in `config/kb-books.json`; the library (`background/library.json`) has no science per work yet.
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
- **Everywhere, at the end**: remove the aliases nobody uses; rewrite "House style" in `CLAUDE.md` as "Atlas" (and its
  line on copper under white text); the eight other languages translate the new keys (`nav.menu`, `sciences`,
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

# Architecture

How The Nahwi is built and where each part lives. The rules every change must follow are in `CLAUDE.md`.

## The repository

An npm-workspaces monorepo, Node 22+:

| Path | What it is |
| --- | --- |
| `apps/web` | The website: Astro, fully static output (about 3,500 pages in English, nearly as many in each of the eight other languages: some 31,800 in all on 25 December 2026). |
| `packages/content` | All content as JSON (terms, texts, lessons, tests, translations, the encyclopedia, news), its schema (`src/schema.ts`) and the validation that writes the bundles in `generated/`. |
| `packages/engine` | The taṣrīf engine (`src/tasrif.ts`): the sound triliteral verb in the six bābs of form I and forms II–VIII and X (with the assimilation of form VIII), past and present in all fourteen persons, active and passive, the moods, imperative and prohibition, the participles and the maṣdar; checked by `test/tasrif.test.ts`. It also generates exercise questions (`src/exercises.ts`). |
| `api/` | Vercel server functions: `contact.js`, `error.js`, `sign-in.js`, `apple-revoke.js`, `paddle.js` and `revenuecat.js` (their logic in `_signin.js`, `_apple.js`, `_paddle.js` and `_revenuecat.js`). |
| `scripts/` | Build and maintenance scripts: the site check, the payments check, the local server for the tests, IndexNow, the Paddle prices (written by The Mantiqi; the script sends nothing here), the taṣrīf tables. The news finder is The Mantiqi's (`docs/news.md`). |
| `e2e/` | Playwright tests against the built site. |
| `supabase/` | The database schema for accounts (migrations, as The Mantiqi has them in `public`; `nahwi-schema.sql`, the same in The Nahwi's schema `nahwi` of The Mantiqi's shared project) and its tests on plain Postgres. |
| `store/` | The apps: `android/` (the Play listing for a Trusted Web Activity of the site) and `ios/` (the Capacitor project of the iPhone app; `store/ios/README.md`). Not workspaces: Vercel never installs them. |
| `archive/` | Kept for later, not built: the Keystatic editing screen (`archive/README.md`). |
| `docs/` | These documents. |

The site never reads the content JSON files directly: `npm run validate -w @nahwi/content` checks them and writes
`packages/content/generated/*.json`, and the site imports those bundles.

## Build, check and deploy

- `npm run build` validates the content, builds `apps/web` and copies `apps/web/dist` to `dist/`, which Vercel serves
  (`vercel.json`: install and build commands, output directory, redirects, headers).
- The site has some 40,000 pages. The build gets 4 GB of heap in `apps/web/package.json` (an 8 GB machine, Vercel's too,
  gives Node only 2 GB by itself, which is no longer enough; measured 2026-12-27: 5 GB in all at its peak), and the unit
  tests run in one process that reads the content once (`--maxWorkers=1 --no-isolate`: 40 seconds instead of five minutes).
- The two largest bundles, the translations of the lessons (`primer-i18n.json`, 68 MB) and of the ṭabaqāt, are read as
  text and parsed on first use (`packages/content/src/index.ts`): as JSON modules they cost the unit tests twice the
  memory and three times the time (2026-12-28). A new bundle that grows past some 10 MB goes the same way.
- `npm run check` runs everything a change must pass: the engine tests, the web unit tests (vitest), the content
  validation, the build, `scripts/check-site.mjs` (broken links, a missing title, description, canonical or
  og:image, a page without exactly one `<h1>`, bad JSON-LD, two English pages with one title) and the Playwright
  tests in `e2e/` (served by `scripts/serve-dist.mjs`): the study path's locks and stars, the madrasa choice,
  previews, tikrār, the calendar, search, the contact fallback, accounts (Supabase answered by the test), and the
  main pages on desktop, phone and a 360-pixel phone without sideways scrolling or script errors. It builds with
  payments off; `npm run check:payments` builds with `CHECKOUT` and `PAYWALL` on and walks what only that shows
  (`scripts/check-payments.mjs`, `docs/accounts-payments.md`).
- GitHub Actions `check.yml` runs the same on pull requests and by hand, not on pushes to `main`:
  those have passed `npm run check` locally, and the private repository's Actions minutes count. A newer run cancels
  one still going; a change to Markdown alone is skipped. Vercel deploys `main` to
  production; other branches get preview deployments, which are never indexed.

## Pages and scripts

- Pages live under `apps/web/src/pages/[locale]/`; every URL starts with the locale. `/en/tools/` (the conjugation
  tables) and the moderation page are English only. The entries of Bughyat al-wuʿāt (`/<locale>/tabaqat/bughya/<id>/`,
  about 2,200 pages) are built in English, in Arabic (the print alone) and in each language an entry is translated
  into, which since 13 December 2026 is every language (`pageIn` in `i18n/index.ts`; the language menu leads elsewhere
  through `englishOnlyFallback` where a page is missing). Al-Sīrāfī's Akhbār (`/<locale>/tabaqat/akhbar/<id>/`, 27
  entries) follows the same rule (`entryLanguages: "en"`), and is in every language since 27 December 2026.
  Moved pages keep their old addresses as permanent redirects in `vercel.json` (the Nuzha's entries moved from
  `/tabaqat/<id>/` to `/tabaqat/nuzhat/<id>/` on 27 November 2026; the rule's lookahead leaves out each book's own
  address, `nuzhat/`, `bughya/` and `akhbar/`).
- A list too long for one page gets pages of its own, and a small JSON file for the search over all of it, read by the
  script only when the reader searches: the Bughya's 2,205 entries stand on the pages of its 30 sections
  (`/<locale>/tabaqat/bughya/section/<n>/`), and its page searches them through `/<locale>/tabaqat/bughya/entries.json`
  (`scripts/tabaqat-search.js`; decisions 2026-12-01); the parts after its entries have a page each
  (`/<locale>/tabaqat/bughya/appendix/<id>/`).
- No inline scripts (the CSP forbids them) and no `on…=` attributes. A page script is a file in
  `apps/web/src/scripts/<name>.js`, imported with `?url` (hashed, cached a year) and loaded with
  `<script is:inline src={url}>` where it used to stand, so it runs at the same moment; head scripts still run before
  paint. Data from the page goes in `data-vars={JSON.stringify({...})}` on that tag and is read with
  `JSON.parse(document.currentScript.dataset.vars)`. TypeScript modules (`<script>` without `is:inline`) are
  bundled by Astro, never inlined (`assetsInlineLimit: 0`).
- The study portal's progress data comes from one cached file per language, `/<locale>/study-data.js`
  (`lib/study-data.ts`, versioned by `?v=<hash>`), loaded just before the head script; never put that data back into
  every page.
- Interface text is never written into a page: `t(locale)` and `fmt()` read `apps/web/src/i18n/<code>.json`.
- Fonts (Atlas, decisions 2026-12-01): Inter for running text and Noto Kufi Arabic for titles, names and Arabic, both
  variable woff2 from `@fontsource-variable/…`, imported in `BaseLayout`; their Latin files are preloaded, so text does not
  shift as they load. Naskh and Amiri, the other typefaces of the settings menu, are in `styles/fonts-alt.css`.
- Styles: `src/styles/global.css` holds the colour and type tokens (light and dark) and imports one file per part of the
  site from `src/styles/atlas/` (base, chrome, kb, scholars, study, account, tools, home; `docs/redesign-atlas.md`).
- Photos (`components/Photo.astro`) are offered in five widths as AVIF and WebP. The hero photo of a knowledge-base
  page loads first (`loading="eager"`, `fetchpriority="high"`); other photos load lazily.

## Security and caching

`vercel.json` holds the security headers (CSP and others) and the cache headers. The CSP allows only this site, plus
vercel.live for the preview toolbar, the Supabase URL in `connect-src`, and Paddle (script, style and img from
cdn.paddle.com, frame buy.paddle.com, connect *.paddle.com; `payment` allowed for buy.paddle.com; the opener policy
is `same-origin-allow-popups` for Paddle's pop-ups). `style-src-attr 'unsafe-inline'` lets Paddle.js size its checkout
window with a style attribute (without it the window stayed 300×150 pixels, found on 18 November 2026; a fallback rule
for `.paddle-frame-overlay` is in `styles/atlas/account.css`); style elements and scripts stay strict. A new outside resource (font, script, embed) needs an entry
there. Hashed assets are cached for a year.

## Offline (PWA)

`apps/web/src/pages/sw.js.ts` is the service worker. It precaches the pages listed in `src/lib/routes.ts` (the
course, the texts, practice and the main knowledge-base pages; add a new study page type there so it works
offline), keeps other pages once read (`nahwi-visited`, the newest 200) and hashed assets (`nahwi-assets`), both
across versions, and saves only the reader's own language (`/sw.js?lang=<code>`). The site can be installed as an
app from the gear menu. In the iPhone app the same service worker runs, because `thenahwi.com` is one of the app's
"app-bound domains" (`WKAppBoundDomains` in `store/ios/ios/App/App/Info.plist`); before the first visit online, the app
shows its own `offline.html`.

The pages that only the iPhone app needs (`components/AppIos.astro`, `AppStoreDialog.astro`) load their code
(`lib/app-ios.ts`) only when `data-app="ios"` is set, so readers in a browser download nothing more.
`apps/web/public/.well-known/apple-app-site-association` (served as JSON, `vercel.json`) lets thenahwi.com links open
the app; Vercel's trailing-slash redirect leaves `/.well-known/` alone.

## SEO and sharing

- `components/Seo.astro`: one `<h1>` per page (the lock note uses `role="heading"`); titles up to 65 characters,
  descriptions about 155 (cut at a sentence or word); every page has an og:image: `public/og/<photo>.jpg` for a page
  with a photo (pass `image={photo}` to `BaseLayout`), `og/default.jpg` otherwise. The share images are made by
  `apps/web/scripts/make-og.cjs` (Atlas: the photo in black and white beside a white panel with the ink logo, the Arabic
  name in Noto Kufi Arabic, the name and tagline in Inter under a gold rule, the address in green; `default.jpg` from the
  home page's photo); run it after adding photos.
- The main pages have search titles and descriptions of their own (`seo` in the UI dictionaries, by path, read with
  `seoFor`; only a language's own dictionary counts), written for what people type: "nahw" and "sarf" without the
  dots, "Arabic grammar", "course". A description that names a free account has a `descriptionNoAccount`, used while
  `ACCOUNTS` is off (the prices page's).
- Structured data (`lib/structured-data.ts`): Person on scholar pages, Book on handbook and library pages (author and
  the work it comments on linked by `@id`), Article on articles, Course for the study portal's levels (`course`,
  `courseList`), and Book on the library's text pages (`textEdition`: the original and our translation, free, linked
  to the work's page by `exampleOfWork` and to its author). Ids use the canonical URL, so one scholar is one entity in
  every language. Text pages are titled for what people search: "<title>: Arabic text and translation"
  (`text.pageTitle`).
- Gated pages say so (`paywalledLesson`): with the paywall on, a lesson of a paid book, and every term of the free
  book (it opens with a free account), carry a WebPage with `isAccessibleForFree: false` and the hidden part
  (`.lockable`), Google's markup for paywalled content. The text is in the page for search engines; without the
  markup the difference with what a reader without access sees could be taken for cloaking.
  `npm run check:payments` tests it.
- The sitemap leaves out every page that is noindex or personal (the root redirect, offline, account, moderation, progress, completion and certificate pages, the term lessons and the hidden `/en/tools/`), and `scripts/check-site.mjs` fails a build with indexing on that lists a noindex page or one whose canonical is elsewhere.
- Search titles of the ṭabaqāt's entries: "<name> in <book>" when it fits in 65 characters, else the name alone; a name
  that another entry has too keeps the book, cut at a word with "…", and a name the print gives twice in one book adds
  "(Entry <n>)" (`entrySearchTitle` in `lib/tabaqat.ts`, `test/tabaqat-titles.test.ts`; since 25 December 2026, when four
  pairs of English entries shared a title). The check of one title per English page runs only in a build with
  indexing on (every page is noindex without it), so `npm run check` does not see it: build with `INDEXING=on` and run
  `scripts/check-site.mjs` before a change to titles.
- Search titles: a scholar page adds the year of death in the reader's language ("al-Abharī (d. 663/1265)") when it fits, so that the Latin name alone is not the same title in every language; a lesson's description starts with the lesson's title, then the book, then the first sentence of the explanation, so that no two lessons share one. The glossary titles in Arabic, Urdu and Persian carry no Latin transliteration and follow what people type ("کلی کا معنی").
- The sitemap is split by section (`chunks` in `astro.config.mjs`: glossary, study, scholars, ṭabaqāt, and the other pages), so
  that Search Console shows for each how much of it is indexed. It gives a lastmod only where it is known (home and news: the
  newest news date). Untranslated pages put
  their canonical on the English page and stay out of the sitemap (`docs/i18n.md`).
- Indexing is on in production (`INDEXING=on` in Vercel). Never add `Disallow` rules to robots.txt; search engines
  must be able to see a `noindex`. The domain is verified in Google Search Console by a TXT record at Yourname: keep
  that record.
- Twice a week (Tuesday and Saturday), GitHub Actions `indexnow.yml` (`scripts/indexnow.mjs`) sends the sitemap to
  IndexNow, the glossary and the lessons first and the entries of the ṭabaqāt last, in batches of 2,000; the key file is
  `public/<key>.txt`. Each engine is asked on its own (api.indexnow.org, which is Bing, and Yandex). Bing takes the key
  since 22 December 2026, after the site was verified in Bing Webmaster Tools by `public/BingSiteAuth.xml`: keep that
  file. Until 28 December the batches were of 100, the job ran out of its time, and Yandex heard only of the Arabic pages.
- Never hard-code the domain: use `SITE_URL` via `apps/web/src/config/site.ts`. The site lives at thenahwi.com
  only; www.thenahwi.com redirects there through the Vercel domain settings (not `vercel.json`, which would loop
  against them).

## Monitoring

- Script errors in readers' browsers go to `api/error.js` (`scripts/error-report.js`, loaded first in `<head>`; live
  site only, at most five per page, nothing about the reader) and show in the Vercel function log as `client-error`.
  A script that catches its own error passes it to `window.__report(e, where)`.
- `.github/workflows/uptime.yml` checks the main pages and the accounts service (Supabase's auth health, with the
  publishable key read from `config/supabase-public.ts`, so a paused project is noticed) every three hours, and opens an
  issue labelled `uptime` when one is down or slow; it closes the issue again when all is well. GitHub mails the
  owner about a new issue.
- Analytics: Vercel Web Analytics (cookieless), production only. The pages load `/_vercel/insights/script.js`, which
  answers 404 until Web Analytics is enabled in the Vercel project (project → Analytics → Enable; not done yet on 25
  December 2026, `docs/setup-new-site.md`). The privacy page says what is measured and stored
  (`privacy` in the UI dictionaries); keep it in step.

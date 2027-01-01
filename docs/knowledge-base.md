# The knowledge base and the house style

The knowledge base is the site itself, free to everyone; the study portal is the course (`docs/study.md`). The news
pipeline is in `docs/news.md`.

## Pages

- **Home** `/<locale>/` (Atlas, B-Home; `pages/[locale]/index.astro`, styles `atlas/home.css`): the hero (kicker, title,
  the Arabic, the lead, the button to the study portal, the search and the line on The Mantiqi) beside a short film (below); the site in figures, counted from
  the content (books and lessons of the study portal, scholars, ṭabaqāt entries, glossary terms); the grammarians from
  Abū al-Aswad to Birgivī on a timeline of their hijri death years (`TIMELINE` in the page, the years from their pages; an
  SVG on wide screens, a list on phones); the six handbooks as a table with their sciences as tags (`sciences` in
  `config/kb-books.json`); the three madrasa paths as cards (first and last book, traditions, levels and books, from
  `curriculum.json`; each leads to its path's article); the three ṭabaqāt books; the news of naḥw and ṣarf from The Mantiqi.
- **Articles**: `/nahw/` (About naḥw and ṣarf: what each is, why ṣarf comes first, the stories of the grammarians,
  the ṭabaqāt of the grammarians, Basra and Kufa) and `/curricula/` (articles
  with `book: "nahw"` or `"curricula"`). A curriculum article
  with `madrasa` ends with the books of that study path (`pathBooks` in `lib/course.ts`). The two section pages list
  their articles numbered under an ink rule (`.kb-index`: the number in green Kufi, the title, the summary). An article
  (`components/KbArticle.astro`) has the knowledge-base head (kicker "section · article 2 of 5", the title, the
  section's Arabic, the summary, the photo) and, below it, its contents numbered under an ink rule and the people in
  it at the side, the text (each heading with its number in green), a photo halfway in long articles, the books of the
  study path as a list, the sources under an ink rule and the previous and next article as outlined boxes.
- **Library** `/books/`: the six handbooks of `lib/kb.ts` `KB_BOOKS` and the works of `background/library.json` in one
  table by century (work with its first sentence, author, died, kind, science, Arabic; Atlas, B-Home), the column
  heads once above the centuries; with a search field and dropdowns for period, kind, language and handbook (through
  `scripts/scholars-filter.js`, which hides list items: so the rows are list items laid out on one grid, `.lib-…` in
  `atlas/kb.css`). The whole row is the link. The handbooks stand out with a green rule at their start, the kicker "One
  of the six handbooks", their whole summary and the size of their catalogue. A work's sciences are tags, only from the
  data (`workSciences` in `lib/work-sciences.ts`, tested in `test/work-sciences.test.ts`): first the work's own
  `sciences` in `background/library.json` (set from what it is, one science unless it really treats more; only in the
  English file, the translations take it from there; empty for the ṭabaqāt, which the site does not tag), else a
  handbook's own `sciences` (`config/kb-books.json`), else the lane a work is read in on the study paths
  (`curriculum.json`), else the sciences of the work it is `on`, through the chain. On a phone
  and an upright tablet each row is a block (the title and the Arabic, the summary, then author · died · kind and the
  tags). A handbook has its page `/books/<id>/` (`components/HandbookPage.astro`): the head with "Book I", the title,
  the Arabic, the lead and the facts (full title, author, died, science, the catalogue's size), the photo beside it;
  under the head a row of links to its parts (and "Read the text"); "Taught on The Nahwi" (the courses on it, as a
  table, where there are any), its articles (`/books/<id>/<article>/`) numbered, the commentaries as a table (work,
  author, died, the glosses on it), the catalogue in figures with its button, and its scholars as a table (the author
  marked). The catalogue of commentaries (`/books/<id>/catalogue/`, `components/BookCatalogue.astro`) has the same
  head, the filters as plain fields and the tree under an ink rule, its lines thin, the kinds and tags as small square
  labels. A library work has a short page at the same `/books/<id>/` (`components/LibraryBookPage.astro`), linked from
  its author's scholar page: the head with its kind and century, the title, the Arabic and the facts (full title,
  author, died, language, science, what it is written on), the summary, its editions, what was written on it (a
  table), the author's other works, the sources and the outlined previous and next; at the side link cards to the
  whole book on the site (a ṭabaqāt book) and to the courses that teach it. The summaries are translated in
  `i18n/<code>/background/library.json` (`getLibrary(locale)`; `docs/i18n.md`).
- **Scholars** `/scholars/` and `/scholars/<slug>/` (`background/people/`; Atlas, styles in `atlas/scholars.css`). The
  list: link cards to the generations and the three ṭabaqāt books, a search field and three dropdowns, kept in the hash
  (`#period=pre&role=translator`): period (before Islam, died before 632; early, to 1200; post-classical, 1200–1500;
  later madrasa, 1500–1900; modern), six broad role groups, and handbook; then the scholars by the century they died
  in, a row each under an ink rule (the name in Kufi over the whole row, the year, the roles and summary, his Arabic
  name at the end, his ṭabaqāt entries as small outlined links). A scholar's page is B-Scholar: the head (KbHero) with
  the roles as kicker, the name, the Arabic, the summary and the full name, and his facts (died, place of death, where
  he came from: the first of his `places`, and his school, linked to the generations); his works as a table (work, kind,
  science, Arabic), a work linked to its page and given its sciences as tags when a handbook or library book by him has
  the same Arabic title (`workSciences` in `lib/work-sciences.ts`); his life, what is uncertain (a soft panel), what
  others wrote on his works (a table), the reception and the sources; at the side link cards to his entries in the
  ṭabaqāt, the courses that teach his books, his school and generation, his places down a line, and his books here.
- **Generations of the grammarians** `/scholars/generations/` (`pages/[locale]/scholars/generations.astro`, text in
  `kb.generations`, styles `.gen-…`): the backbone of the scholars, after the idea of Hanafiatlas's scholars by century
  and region. An introduction on the ṭabaqāt works (with links to them in the library, kind `biography`); then
  al-Zubaydī's lists (Ṭabaqāt al-naḥwiyyīn wa-l-lughawiyyīn: the grammarians and lexicographers of Basra and Kufa, the
  Egyptians, the men of Qayrawān, the Andalusians), each list under an ink rule and each generation a row with its
  number in Kufi (no tiles) and its scholars in the order of his entries; then the later grammarians by `school`, and
  everyone by the hijri century of his death, in columns. Beside each name his Arabic name, and under it on one line the
  hijri year of death (`diedHijri` in `lib/kb.ts`), his city (the last of his `places`: list a scholar's places in the
  order of his life, the place of death last), his ṭabaqāt entries and his books with a page. Each person has `school` (`SCHOOLS` in the
  schema: basra, kufa, baghdad, egypt-sham, andalus, maghrib, hijaz-yemen, persia-central-asia, ottoman, india) and,
  where al-Zubaydī lists him, `tabaqa` `{ list, n, entry }`; `loadBackground` checks that the generation exists in the
  list, that the list fits the school, and that every Basran and Kufan has his place (`TABAQA_GENERATIONS`). Linked
  from the scholars page, the home page (under the masters) and each scholar's aside (his school and generation). A
  person's `name` is his full name and `known` the short one the lists show (`shortName`).
- **The ṭabaqāt** `/tabaqat/` (`pages/[locale]/tabaqat/`, data in `packages/content/tabaqat/<book>.json`, schema
  `TabaqatBook` checked by `loadTabaqat`, bundle `generated/tabaqat.json` through `getTabaqat()`; helpers in
  `lib/tabaqat.ts`, styles `.tb-…` in `atlas/scholars.css`; how the books are made: `docs/tabaqat-pipeline.md`): three
  classical histories of the grammarians, each on the site whole, as the backbone of the scholars, shown in the order
  of their authors' dates (`BOOK_ORDER`: al-Sīrāfī, Ibn al-Anbārī, al-Suyūṭī). `/tabaqat/` is the
  overview of the books, a table (the book with its Arabic title and summary, its author, order, print and number of
  entries) and how they fit together; each book has `/tabaqat/<book>/` and each entry `/tabaqat/<book>/<id>/`
  (`[book]/index.astro`, `[book]/[id].astro`, one template for all the books, the book's own texts through `bookText`). The Nuzha's old addresses `/tabaqat/<id>/` redirect permanently to `/tabaqat/nuzhat/<id>/`
  (`vercel.json`; the rule leaves out every book's own address, so a new book's id goes into its lookahead).
  - **Akhbār al-naḥwiyyīn al-Baṣriyyīn** `/tabaqat/akhbar/` (`akhbar.json`, `order: "generation"`,
    `entryLanguages: "en"`; since 27 December 2026): al-Sīrāfī's history of the Basran grammarians, 27 entries from
    Abū al-Aswad to Ibn Shuqayr, from Krenkow's print (Beirut 1936). Its page lists the entries by century, as the
    Nuzha's; its entry pages are built in English, in Arabic and in the languages an entry is translated into, the others
    linking to the English, as the Bughya's. A page of the print that the scan does not show is an entry's `gaps`
    (al-Māzinī, p. 77): `TabaqatParagraphs` puts a short note (`kb.tabaqat.gap`) where it falls.
  - **Nuzhat al-alibbāʾ** `/tabaqat/nuzhat/` (`nuzhat.json`, `order: "death"`): Ibn al-Anbārī's history of the
    grammarians, 181 entries, every entry under the hijri century in which its man died.
  - **Bughyat al-wuʿāt** `/tabaqat/bughya/` (`bughya.json`, `order: "alphabetical"`): al-Suyūṭī's dictionary of the
    grammarians, 2,205 entries (`staging/bughya/`). One page for them all came to 2.5 MB, so since 1 December 2026 each of
    its 30 sections (each entry's `section`: "بَابُ الْمُحَمَّدِينَ", "حَرْفُ الْهَمْزَةِ" …) has a page of its own,
    `/tabaqat/bughya/section/<n>/` (`[book]/section/[n].astro`, `bookSections` in `lib/tabaqat.ts`, which also gives
    each section its transliteration and the letter of the index): the letters as square links, its entries in the
    book's order with a search field and a century dropdown, the sections before and after. The book's page has the
    index of the sections (letter, transliteration, Arabic, entries and their numbers) and a search of all the entries
    (`scripts/tabaqat-search.js`: it reads `/<locale>/tabaqat/bughya/entries.json`, `[book]/entries.json.ts`, when the
    reader first types or picks a century, and shows the first 100 matches as rows; `#century=c9` still works, and the
    old `#s3` and `#section=s3` lead to the section's page). An entry's kicker ("Entry 224 of 2,205") and its section
    in the aside lead back to its row in its section (`entryInList`, `#e-<id>`). The parts after the entries (`appendix`:
    the lists of kunyas, nicknames and nisbas, of names shared and names written alike, and the chapter of hadiths, some
    830 KB of the page's HTML) each have a page too, `/tabaqat/bughya/appendix/<id>/` (`[book]/appendix/[part].astro`;
    the old `#kuna` … lead there), listed on the book's page under "After the entries"; the author's closing stays a fold.
    The notes on the print's readings of a part (`notes`), of the preface (`prefaceNotes`) and of the closing
    (`closingNotes`), one line for each place, follow their paragraphs in a fold as an entry's notes do (`TabaqatParagraphs`
    with `notes`; in English until translated). Because it is so large, its **entry
    pages are built only in English, in Arabic and in the languages an entry is translated into** (`entryLanguages:
    "en"`, `entryLocale`): the other languages show the book's page, link to the English entries (`entryHref`, the
    rows, the search's `entries.json`), and their language menu leads from an entry to its row in their section page
    (`pageIn`, `englishOnlyFallback` in `i18n/index.ts`); its entries in the site search carry the name, the year
    of death and the id only. Its scan is the Internet Archive's, and its pages link to the archive's page viewer
    (`edition.pageUrl`, "{leaf}" = PDF page − 1).
  - Both: the book page has its head (KbHero with the author, his death, the print and the number of entries), our
    introduction beside the details of the print and its scan, the source note (`tabaqatSource` in `lib/sources.ts`),
    the author's preface behind a fold (folds have an ink rule above and a plus that turns to a minus), and the entries
    as rows: number, name in Kufi, year, city (`place`, else his last place) and pages, the heading of the print at the
    end of the row (under the name on a phone), with a search field (`scripts/scholars-filter.js`, `window.__hl`). An
    entry page is B-Entry: the crumbs (Ṭabaqāt, the book, the section), "Entry 21 of 181" in Kufi, the name and the
    Arabic heading; the Arabic paragraph by paragraph under an ink rule and between hairlines
    (`components/TabaqatParagraphs.astro`: verse as hemistichs side by side), each with its page above it, linked to
    that page of the scan (PDF page = print page + `edition.offset`), a button that copies it, and under it the
    translation in the page's language where the entry is translated, else our English (marked `lang="en"`); on an
    Arabic page the Arabic alone, the print's heading as the h1 with the transliteration under it, and a link card to
    the English page (decisions 2026-12-06); the notes on doubtful readings in a fold; the entries before and after as
    outlined links. At the side the facts (died, place, the pages of the print linked to the scan, the section), the
    scholar's page as a soft card, his entries in the other books as link cards, and a word on the print. Number ranges
    stay left to right on right-to-left pages (`ltrRun`, `rangeVars`). The Gregorian year beside an entry's Hijri year
    of death is made honest when shown (`entryDied`, `honestDied` in `lib/kb.ts`, `test/tabaqat-dates.test.ts`): the
    books give only the Hijri year, so the scholar page's year is used where it has the same Hijri year, and otherwise
    both years the Hijri year falls in ("672/1273–74"); the data keep what the chunk workers wrote. Entries are numbered 1, 2, 3 … in the book's order; `person` ties an entry to
    `background/people/<slug>.json` (the validation fails on a slug without a page). Each scholar page shows his entries
    in the three books as link cards ("In the ṭabaqāt"); the scholars list and the generations page put links to them
    beside his name ("Akhbār 18", "Nuzhat 15", "Bughya 1104"); the home page (under the masters), the scholars page,
    the library entries `akhbar-al-nahwiyyin`, `nuzhat-al-alibba` and `bughyat-al-wuat` and the menu (Ṭabaqāt, the
    overview) link to the books; the entries are in the site search. Interface text in `kb.tabaqat` (the Nuzha's at its
    top, the Bughya's own in `kb.tabaqat.bughya`, al-Sīrāfī's in `kb.tabaqat.akhbar`, the overview's in
    `kb.tabaqat.overview`). The pages are English (our translation) in every language until translated
    (`i18n/<code>/tabaqat/<book>.json`, laid over the English by `tabaqatIn`; `docs/tabaqat-pipeline.md`, "Translating
    the ṭabaqāt"); a translated page counts as the language's own (`lib/translated.ts`), and the note on the print
    says whose text is shown (`printNote`, `printNoteTranslated`, `printNoteArabic`).
- **Glossary** `/glossary/` and `/glossary/<slug>/` (`background/concepts/`, schema `BackgroundConcept`): every concept
  of ṣarf and naḥw, free to read without an account, as the knowledge base's way into search. The A–Z list is a table by
  letter (the term with its transliteration and definition, its topic, its Arabic; `.gl-…`; a name stands under the word itself, not under its article: "De hal" under H) with a bar of letters, a search
  field and a topic dropdown (`category`, through `scripts/scholars-filter.js`; a word it does not have as typed is looked
  for by its sound, as in the site search). An entry (since 29 December 2026; `pages/[locale]/glossary/[slug].astro`,
  `lib/concept.ts`) has:
  - the head: topic as kicker, name, Arabic, transliteration, and the facts at a glance (`facts`: what English grammar calls
    it, its case or mood, the question it answers, its plural, its opposite); the glossary's photo only on wide screens;
  - the definition as lead, the explanation (`body`), how to recognise it (`recognise`, numbered), its kinds (`kinds`), and
    examples, most of them parsed word by word (`examples[].irab`);
  - what it is easily confused with (`compare`: "Hal or tamyiz?"), told apart in a few sentences;
  - what the books say of it in their own words: passages by reference (`passages`: book, lesson, index), and questions of
    the lessons' tests by id (`quiz`), answered on the page and kept nowhere (`components/ConceptQuiz.astro`). Both come from
    the primers, so they are there in every language the lessons are in (a passage without a translation is left out);
  - at the side the lessons on it (`lessons`), the lesson of al-Mabādiʾ (`term`), related concepts and handbooks.
  Its search title is its name in the page's language with the term in Latin letters, and what the page gives
  (`conceptTitle`: "Broken plural (jam' taksir) in Arabic: meaning and examples"): Search Console shows that readers look
  for the word of their own language as well as for the term.
  In another language the parts a translation does not have yet are left out, not shown in English (`conceptIn` in
  `packages/content/src/index.ts`). `scripts/validate.ts` checks every reference, and that a translation keeps the lists.
  The category `jargon` holds the words of the commentaries and of the Baṣran–Kūfan debate (samāʿ, qiyās, ʿilla, taqdīr,
  maḥall, wa-fīhi naẓar, fa-in qīla … qultu …). An Arabic form in an entry is taken from a lesson, a print or the Qurʾān, or
  comes from the engine (`scripts/tasrif.ts`), never typed by hand.
  Each term lesson links to its free entry. The header has Glossary as a main item; on a phone it takes the place of
  the Home tab (the logo leads home). It is the site's only A–Z list: `/terms/` redirects here, the term lessons are
  `noindex`, and the word pop-ups link here.
- **News** `/news/`: The Nahwi gathers no news of its own; the page reads The Mantiqi's field `nahw` from its feed in
  the browser (`scripts/parent-news.js`, `docs/news.md`) and lists the items under an ink rule, the date in a column
  at the start, the headline in Kufi and the gist; the head has the button to all the news at The Mantiqi. The home
  page shows the latest three the same way.
- **About**: naḥw and ṣarf, the site (`/about/` names the reviewing teacher, once there is one, and the site owner, `src/config/about.ts`, text
  in `about` of the UI dictionaries), updates (`/updates/`, from `config/updates.ts`), contact and privacy; prices
  and the legal pages are in `docs/accounts-payments.md`. `/about/` has the knowledge-base head without a photo (the
  site's Arabic name under the title, the introduction as lead), the two parts of the site as a list, the text, and at
  the side the people as cards and a link card to the contact page.
- **Updates** `/updates/`: a log of what was added (texts, courses, languages, encyclopedia, site), newest first, by
  month: the head, then each month under an ink rule, each entry a row with its date and kind (in green) in a column at
  the start. Add an entry to `config/updates.ts` whenever something a reader would notice goes live.
- **Contact** `/contact/` (the head, the form beside a soft panel with the address and what to write about): a form (name, email, subject, page, message; `#topic=` and `page=` fill it in, as a fragment or a query) posted to
  `api/contact.js`, which checks it and forwards it to The Mantiqi's contact function (`https://themantiqi.com/api/contact/`,
  with `site: "nahwi"`), which mails it through Resend with The Mantiqi's key to `SITE.email` (info@themantiqi.com, The
  Mantiqi's address) with the writer as Reply-To and The Nahwi in the subject (decisions 2026-12-20; tested in
  `test/contact.test.ts`). With `RESEND_API_KEY` set in this project's Vercel (optional `CONTACT_FROM`, `CONTACT_TO`)
  it would mail from here instead; none is set. On an error the reader's own mail program opens with the message
  filled in. A hidden field and a minimum time keep robots out (they are dropped here, never forwarded); nothing is
  stored on either site, and the privacy page says so, and that a message passes through The Mantiqi's server.

Interface text of the knowledge base is in the `kb` dictionary.

## Search marks

The site search (`scripts/search.js`) first looks for a name as it was typed (without marks, case or al-). When no name
has the word, it compares by sound (`__hl.sound`, with `__hl.near` for one letter's difference in a longer word), so
mansoob, haal, idhafa, i3rab, alfiyah and Sibawaih find their pages (`test/search-sound.test.ts`; since 2026-12-28).

Every search (the site search with its result list and the page opened from it via `?hl=`, the glossary A–Z, the
scholars list, the book catalogues) finds and marks words the same way, through `window.__hl`
(`components/HighlightLib.astro`, in `<head>`): folded like the search, all words must occur, hits wrapped in
`mark.search-hl` (green). Results whose match is not in the title show the piece of text where it occurs. A new search
field uses the same helper.

## House style: "Atlas"

Chosen by the owner on 1 December 2026 (design B; decisions 2026-12-01, `docs/redesign-atlas.md`), for the whole site:
the knowledge base and the study portal look the same. The colours are "Madrasa green", which he chose from four themes
on 29 December 2026, in place of the first ink and green.

- **Colours** are tokens in `apps/web/src/styles/global.css`, light and dark; never hard-code a colour. A white ground
  (`--ground`), a green-black ink (`--ink`, `#0e1f18`) for text and the strong rules, `--muted` for secondary text, `--soft` for
  bands and side panels and as the study portal's ground, `--surface` for cards on it, `--hairline` between rows and
  `--line` around fields and outlined buttons. One green (`--accent`, `--accent-ink` on hover, `--accent-soft` for the
  selected row, `--on-accent` for text on it) for links, the main action and the current item. The bar at the top and the
  footer are deep green in both themes (`--bar`, `--on-bar…`). Gold (`--gold`, `--on-gold`) only on deep green: the
  menu's current item, the way into the study portal, the main action on a panel; on the light ground gold is text
  (`--kicker`, the kickers) and a drawing (`--star`, the stars of a passed lesson), each dark enough to read. The deep
  panel (`--deep`, `.panel-deep`) for the one thing that matters now (the current level); inside it the accent turns gold.
  True red only for wrong answers and errors (`--bad`); a right answer has its own, brighter green (`--good`). Locked
  items are greyed with `--muted`, not with opacity. Dark mode is a green-black (`#0b1511`) with the same roles. The tokens of
  "Turkoois en koper" (`--red`, `--red-fill`, `--header`, `--sky…`, `--glass…`, `--panel…`) are gone (1 December
  2026); `--bg` (the page's ground, soft in the study portal) and `--mark-…` (the logo's square) remain.
- **Shape**: a strict grid (`.atlas-wrap`, 1280px), square corners, thin rules: a 1px ink rule on top of lists and
  tables (`.atlas-table`, `.rule-list`, `.figures-row`, `.facts`), hairlines between rows; no shadows, except under a
  floating menu or window. Tables, a timeline and figures where the content is data.
- **Type**: Noto Kufi Arabic (`--font-head`, `.k`, `.kufi`) for every title (h1–h3), the logo, the names of books,
  scholars, paths and sections in lists, tables, cards and the timeline, the big numbers and every Arabic title; Inter
  (`--font-body`) for running text. Both are self-hosted variable fonts (`@fontsource-variable/…`, imported in
  `BaseLayout`), so they work offline, in the apps and under the CSP. Long vocalised Arabic (a matn, a ṭabaqāt paragraph,
  a lesson's passages: `.ar`, `--font-arabic`) keeps the reader's typeface (Kufi, Naskh or Amiri in the settings of the
  study portal). No marks on Latin letters anywhere (`lib/plain-latin.ts`); write new interface text plain.
- **The sciences** are tags in Arabic, white on a bright colour, in Kufi (`components/ScienceTag.astro`, `.sci`,
  `lib/sciences.ts`): نَحْو blue (`--nahw`), صَرْف orange (`--sarf`), لُغَة teal and بَلَاغَة violet; at least 4.5:1, in both
  themes.
- **Buttons**: square, at least 44px; the main action green (`.btn-main`, `.btn-red` is the older name), the others
  outlined (`.btn-outline`), `.btn-ink` for the search button. Fields have a 1px line and a green focus ring; the search
  bar is field and button under one ink line (`.search-field`).
- **A knowledge-base page** (B-Scholar; `components/KbHero.astro`, `atlas/kb.css`) opens with its head: a soft band
  across the page with the crumbs, a gold kicker, the title in Kufi, its Arabic under it in Kufi and muted (at the start
  of the line, as the title), the lead, and the facts in two columns under an ink rule (`facts`, or a `<dl
  class="facts">` in the slot "facts"; `.facts-wide` spans both). The page's photo stands at the end of the band, as tall
  as the text, in black and white; without a photo (About, contact, updates, a scholar) the facts stand beside the text.
  On a phone the photo comes last in the band, at 2:1. Under the head the content sits in the same 1280px grid
  (`.atlas-wrap`; `.kb-wrap` is its older name): sections with the title at the start and the Arabic heading muted at
  the end (`.kb-head`), lists and tables under a 1px ink rule with hairlines between rows (`.atlas-table` with
  `.kb-table`, which turns each row into a block on a phone; `.rule-list` with `.kb-index`, `.kb-link-list`), the body
  (`.kb-body`, at most 46rem) beside its aside (`.kb-aside`: link cards, lists), sources under an ink rule, outlined
  previous and next (`.kb-pager`), notes on the soft ground with a green rule at the start (`.kb-note`), filters as a
  search field under an ink line beside square dropdowns (`.kb-toolbar`, `.kb-select`: a chosen one in soft green).
  The old turquoise panels, the square-Kufic numbers and the rotated tiles are gone from these pages: numbers and rules
  mark the order. An Arabic title in a table cell sits in a span of its own (`<td class="end"><span class="kufi">`), so
  the cell keeps the page's direction and "end" is the page's end in both directions.
- **The header** is one deep green row that stays at the top: the logo (a white tile with the square-Kufic nūn in green,
  the name in Kufi), the menu (Library, Scholars, Ṭabaqāt, Curricula, Glossary, News, About), the tools (search,
  settings, support and account when on) and the study portal as the gold button. About and the study portal show their
  pages in a second row. On phones and upright tablets the menu is a tab bar at the bottom (Library, Scholars, Glossary,
  Study, and Menu, which opens the whole menu as a sheet above the bar), the same in both areas. The footer: the site and
  The Mantiqi, the languages, the accounts and the address, the apps in the stores (Google's Google Play badge and an
  App Store button that says "coming soon" until the iPhone app is there; `components/AppBadges.astro`, hidden in the
  apps), then terms, refunds, privacy and contact.
- **Photos**: seventeen photos of Arabic inscriptions, chosen by the owner (tile, stucco, paint, wood and stone; Unsplash,
  `public/photos/`, listed with alt text and, for the record, the photographer and Unsplash page in
  `src/config/photos.ts`). The files are in colour; the site shows them in black and white with a little more contrast
  (`picture img` in `atlas/base.css`, and the share images in `make-og.cjs`). None says where it was taken, so none has a
  `place` and no caption is shown. The home page had a painted vault with the name Allāh among panels of calligraphy
  (`painted-vault-allah`, Pexels, from 1 December 2026, the owner's choice); since 18 December a short film starts from
  it (below), and the vault stays the share image of the pages without one of their own (`default` in `make-og.cjs`).
- **The home page's film** (`public/video/home-intro.{webm,mp4}`, since 18 December 2026): made in Google Flow from two
  frames, the painted vault and the logo on the darkened vault, like The Mantiqi's: the vault dims and the green tile with
  the nūn rises into the middle and stays. Five seconds, silent, 1920×1080 (Flow's upscale), WebM (VP9) offered first and
  MP4 (H.264) for Safari (about 0.7 and 1 MB; the detailed vault of the first second is most of it); played once (`autoplay muted playsinline`, no loop), it stops on the logo. Its first frame is
  the poster (`home-intro-start.webp`, 1280 wide, about the weight of the photo it replaced), so the hero is never empty while it loads; with reduced motion
  `scripts/hero-video.js` shows only the last frame (`home-intro-end.webp`). Unlike the photos it is shown in colour, as The
  Mantiqi's is: in black and white the tile of the logo sank into the darkened vault (one `filter` on
  `.home-hero-video` in `atlas/home.css` would change that). Flow made it with a navy tile; `scripts/green-film.py` turned that into the
  green of the bar, frame by frame (29 December 2026). It is decorative (`aria-hidden`). Cached like
  the photos (`/video/` in `vercel.json`). Sultan Ali's painted arch with Allāh kāfī
  (`painted-arch-allah-kafi`) stays the home page's share image and the Indian path's photo; the glossary has the tiled
  portal with its verse (`tiled-portal-verse`); the carved stucco medallion (`stucco-medallion-blue`) is kept for
  articles and scholars without a photo of their own. Each section, handbook and madrasa path has its own (`KB_SECTIONS`
  in `lib/kb.ts`, `config/kb-books.json`, `curriculum.json`), and articles and scholars without one get one of the
  seventeen by `photoFor`. They stand beside the text, never as a background behind it. After adding a photo, put its
  1600-wide WebP in `public/photos/`, run `apps/web/scripts/make-photos.cjs` (the smaller sizes) and
  `apps/web/scripts/make-og.cjs` (the share images).
- The logo is a square-Kufic nūn (ن), its dot a square: on the site an ink tile with a white nūn (`--mark-bg`); the
  favicon, the PNGs in `public/icons/`, the app icons and the share images still have the copper tile of "Turkoois en
  koper" until the owner decides. The site's Arabic name is النَّحْوِيّ.
- **The CSS** is one file per part of the site in `src/styles/atlas/`, imported by `global.css` (which holds only the
  tokens): `base.css`, `chrome.css`, `kb.css`, `scholars.css`, `study.css`, `account.css`, `tools.css`, `home.css`
  (`docs/redesign-atlas.md`).
- Right-to-left languages use logical CSS properties (`docs/i18n.md`); the phones' safe areas are the one exception, as
  they are physical (`atlas/chrome.css`).

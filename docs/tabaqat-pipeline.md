# The ṭabaqāt of the grammarians on the site (from 27 November 2026)

The owner's wish: take one classical ṭabaqāt work of the grammarians, put the whole book on the site, entry by entry,
on a page of its own, and make it the backbone of the encyclopedia — every entry tied to its scholar's page.

## The book

Ibn al-Anbārī (Abū al-Barakāt, d. 577/1181), **Nuzhat al-alibbāʾ fī ṭabaqāt al-udabāʾ**: the grammarians and
philologists from Abū al-Aswad al-Duʾalī to the author's own time, in chronological order, about 190 entries. It
follows al-Zubaydī and the older lists and is the shortest complete ṭabaqāt of the grammarians from the classical
period. The text follows a **public-domain print** (the Cairo print of 1294/1877, or another print before about 1930),
never a modern edition: a modern edition's text, vocalisation and notes may not be used (an OpenITI or Shamela text,
made from a modern edition, may serve only as a consonant draft to compare, never for vowels or notes).

## Who does what

- **The lead** (one worker): confirms the print and its scan, lists every entry with its pages in
  `packages/content/staging/nuzhat/PLAN.md` and divides them into four chunks of about equal length; builds the data
  format, its validation and the pages (see below); and at the end merges the chunks, ties each entry to its scholar
  (an existing page in `packages/content/background/people/`, or a new one it writes from the entry and a real
  source), and makes the book the backbone (the generations page and the scholar pages link to it).
- **Four chunk workers**, one per chunk of PLAN.md: transcribe their entries from the page images and translate each
  into English, writing `packages/content/staging/nuzhat/chunk-<k>.json` and the marker `READY-<k>` when done.

## The entry format (`chunk-<k>.json`)

```json
{ "chunk": 1, "entries": [
  { "n": 1, "id": "abu-al-aswad", "heading": "أَبُو الْأَسْوَدِ الدُّؤَلِيُّ", "name": "Abū al-Aswad al-Duʾalī",
    "died": "69/688", "pages": "4–9",
    "paragraphs": [ { "ar": "…fully vocalised Arabic of one paragraph…", "page": "4", "en": "…English…" } ],
    "person": "abu-al-aswad", "notes": "doubtful readings, if any" }
] }
```

- `n` is the entry's number in the book (in order through the whole book), `id` a slug of the name (as the people
  files name the scholar where one exists), `person` the slug of an existing scholar page if there is one (else
  leave it out: the lead adds it).
- The Arabic is transcribed from the print's page images, fully vocalised (the print's vowels where it has them,
  ours otherwise), in paragraphs as the print has them (split a long one at a sentence), each with its page; verse
  lines as "hemistich * hemistich". Isnāds and quoted verses are part of the entry.
- The English is our own translation: faithful, readable, the names in ALA-LC transliteration, verse translated as
  prose; no commentary. Where a reading is doubtful, say so in `notes`, never in the text.

## Rules

`CLAUDE.md` holds. Never run `npm run validate`, build or check except the lead, and the lead only wrapped in
`flock /tmp/nahwi-gen.lock …`. Never commit. Downloads go to `/tmp/books/nuzhat/` (never run anything from there).
Keep `packages/content/staging/nuzhat/STATUS.md` up to date (one line per chunk and per step); a worker whose context
runs low writes exact hand-over notes there (which entries are done) so the next one can continue.

# The second book: al-Suyūṭī's Bughyat al-wuʿāt (from 27 November 2026, 23:35)

The owner's choice after the Nuzha: Jalāl al-Dīn al-Suyūṭī (d. 911/1505), **Bughyat al-wuʿāt fī ṭabaqāt
al-lughawiyyīn wa-l-nuḥāt**, the fullest ṭabaqāt of the grammarians and philologists (about 2,200 entries, up to the
author's time; it takes over much of the Nuzha, al-Zubaydī, al-Qifṭī and Yāqūt). It becomes the full reference
beside the Nuzha, which stays the chronological story of the first centuries: every scholar page links to both.
The text follows a **public-domain print**, the Cairo print of 1326/1908 (Maṭbaʿat al-Saʿāda, ed. Muḥammad Amīn
al-Khānjī) or another print before about 1930; never a modern edition (Abū al-Faḍl Ibrāhīm's included). The rules
above hold, with these differences:

- **Folders:** `/tmp/books/bughya/` for downloads, `packages/content/staging/bughya/` for PLAN.md, STATUS.md,
  `chunk-<k>.json` and `READY-<k>`; the book goes to `packages/content/tabaqat/bughya.json` (same `TabaqatBook`
  schema; extend it only where the Bughya needs it, e.g. the alphabetical sections).
- **Chunks:** the book is long, so the lead divides it by pages into chunks of about **25 print pages** (the print
  is typeset, so a page holds much more than a page of the Nuzha), numbered in order, and the coordinator starts one
  worker per chunk as places free up. A worker whose context runs low writes in STATUS.md the last entry finished, and
  the next worker for that chunk goes on from there.
- **Order:** the book is alphabetical (those named Muḥammad first). Keep the book's order and numbering; the pages
  also offer the entries by century of death (from `died`).
- **Pages:** the site now has two ṭabaqāt works. `/<locale>/tabaqat/` becomes the overview of both; each book lives
  at `/<locale>/tabaqat/<book>/` with its entries at `/<locale>/tabaqat/<book>/<id>/` (the Nuzha moves to
  `/tabaqat/nuzhat/…`; add permanent redirects from the old Nuzha addresses in `vercel.json`). Because the Bughya is
  so large, **build its entry pages in English only** (other locales link to the English entry) until it is
  translated, and keep its search index to name, death year and id, so the build stays within the machine's memory.
- **Linking:** at the merge, tie each entry to an existing scholar page where there is one (the 142 people and any the
  Nuzha agents add); new scholar pages only for grammarians the site's books or curricula name, the rest later.
- **Done (lead, 27 November):** the print is confirmed (Cairo 1326/1908, Bibliotheca Alexandrina's copy on the
  Internet Archive, PDF page = print page + 4), the plan and the 19 chunks are in `staging/bughya/PLAN.md`, the pages
  are built (`docs/knowledge-base.md`, "The ṭabaqāt"). Chunk workers number their entries `<chunk>-<k>`; the lead
  merges with `staging/bughya/_merge.py` (renumbering, the Common Era years, stable ids in `ids.json`, scholar ties in
  `person.json`), which writes `tabaqat/bughya.json`. Chunk 18 holds the lists after the entries and chunk 19 the
  chapter of hadiths and the closing, both as `appendix` (schema `TabaqatAppendix`).
- **The notes outside the entries (6 December):** since the scan check the Arabic is written as the print has it,
  misprints included, the English keeps the intended reading, and the notes say what the print reads. The preface, the
  parts after the entries and the closing have such notes too, as an entry's: `prefaceNotes` and `closingNotes` on the
  book, `notes` on a part, one line for each place ("p. 444: the print reads «…»; read …"), separated by `\n`; a line
  that begins with its page must name a page of its part (`loadTabaqat`). Shown in a fold under the paragraphs, as on an
  entry's page (`TabaqatParagraphs`, `notes`).

# The third book: al-Sīrāfī's Akhbār al-naḥwiyyīn al-Baṣriyyīn (from 27 December 2026)

The owner's wish (27 December 2026): add the classical biographical works of the grammarians that are free of
copyright and add something. The choice is Abū Saʿīd al-Sīrāfī (d. 368/979), **Akhbār al-naḥwiyyīn al-Baṣriyyīn
wa-marātibihim wa-akhdh baʿḍihim ʿan baʿḍ**, the oldest account of the school of Basra, from teacher to pupil, from
Abū al-Aswad to the author's own teachers Ibn al-Sarrāj and Mabramān (why this one and not the others:
`docs/decisions.md`, 2026-12-27). Book id `akhbar`: `/<locale>/tabaqat/akhbar/` and `/<locale>/tabaqat/akhbar/<id>/`.
The rules of the first book hold, with these differences:

- **The print:** the first print, edited by Fritz Krenkow (1872–1953), Bibliotheca Arabica IX of the Institut d'Études
  Orientales of Algiers, Beirut: al-Maṭbaʿa al-Kāthūlīkiyya, and Paris: Paul Geuthner, 1936 (ix + 116 pp.); free of
  copyright since 1 January 2024, 70 years after the editor's death. The scan is the Bibliotheca Alexandrina's copy on
  the Internet Archive (`AAlexandrina-110562`, 136 PDF pages), **PDF page = print page + 2** (PDF 15 = p. 13, the
  basmala; PDF 111 = p. 109, the colophon), with the Internet Archive's page viewer as `pageUrl`. The text is the main
  body of pp. 13–109 only: Krenkow's Arabic introduction (pp. 3–9), his footnotes and his indexes are not taken over (a
  reading he corrects may be named in an entry's notes), and the manuscript's folio marks he sets in the text ([147])
  are left out. The later Cairo edition (al-Zaynī and Khafājī, 1955) is under copyright and never used.
- **Entries:** the print heads most men ("أخبار التوزي"); where al-Sīrāfī names several men in one passage (the last
  pages: Abū Dhakwān with ʿAsal ibn Dhakwān and Abū Yaʿlā ibn Abī Zurʿa, al-Zajjāj with Ibn Kaysān, Ibn al-Sarrāj with
  Mabramān, Ibn Shuqayr with Ibn al-Khayyāṭ), the entry bears the first name and its notes name the others. 27 entries,
  the author's one-line opening as `preface` (p. 13) and the copyist's colophon (ʿAlī ibn Shādhān al-Rāzī, Jumādā
  al-ūlā 376) as `closing` (p. 109). 26 entries are tied to a scholar page; Abū Dhakwān has none yet.
- **Order and pages:** `order: "generation"` (the book's own order, teacher to pupil; the overview says "By
  generation"); the book's page lists the entries by century of death, as the Nuzha's. The entry pages are built as the
  Bughya's (`entryLanguages: "en"`): in English, in Arabic (the print alone) and in each language an entry is translated
  into, which is every language since 27 December 2026. On the site the books stand in the order of their
  authors' dates (`BOOK_ORDER` in `lib/tabaqat.ts`): al-Sīrāfī, the Nuzha, the Bughya.
- **Who did it:** a lead (format, pages, merge, docs) and four chunk workers by print page (13–36, 37–60, 61–84,
  85–109), each following its last entry onto the next pages, in `packages/content/staging/akhbar/` (gitignored, as
  the other books' staging: PLAN.md, STATUS.md, `chunk-<k>.json`, `READY-<k>`). The lead merged them as they were: the
  entry ids, the order of the paragraphs and their numbers are the chunks' (the translators work from the chunks), only
  `n` runs through the book. The chunk boundaries were checked: Yūnus ends on the first line of p. 38 where al-Khalīl
  begins, al-Aṣmaʿī runs from p. 58 to p. 67 where Abū ʿUbayda begins, al-Māzinī ends on p. 85 above the heading of
  al-Tawwazī; nothing is missing or doubled.
- **A missing page:** a page the scan does not show is an entry's `gaps` (`{ "after": <paragraphs before it>, "page":
  "77" }`): the reader sees a short note where it falls (`kb.tabaqat.gap`, `TabaqatParagraphs`), and the entry's notes
  say what is lost.

- **Second reading and translations:** two readers then compared the whole Arabic and English with the scan again (120
  corrections, 64 of them in the Arabic), and the translations into nl, ur, fa, tr, id, ru and fr
  (`i18n/<code>/tabaqat/akhbar.json`) were brought in line with them before anything went live.

**Open (27 December 2026):**

- **P. 77 of the print** (in al-Māzinī's entry: the end of his audience with the caliph al-Wāthiq and the opening of
  the poem that goes on at the top of p. 78) is faded away in the only scan to hand (the PDF and the JP2 files of
  `AAlexandrina-110562` alike). It must be transcribed from another copy of Krenkow's print (Columbia's in Arabic
  Collections Online, https://hdl.handle.net/2333.1/1ns1rrt0, whose viewer was down for maintenance on 27 December),
  then the `gaps` line removed from `mazini` and its notes corrected.
- A scholar page for Abū Dhakwān (al-Qāsim ibn Ismāʿīl) and for Mabramān, should the owner want them.

# Translating the ṭabaqāt (from 6 December 2026)

Both books are translated from our English, with the Arabic beside it, into nl, ur, fa, tr, id, ru and fr. **Not into
Arabic**: an Arabic page shows the print's Arabic alone (its heading as the title, the transliteration under it, a link
to the English page for our translation; decisions 2026-12-06), so nothing of the print is translated into Arabic.

## The format

One file per book and language, `packages/content/i18n/<code>/tabaqat/<book>.json` (`nuzhat.json`, `bughya.json`),
schema `TabaqatTranslation` in `src/schema.ts`, checked by `loadTabaqatTranslations` in `src/load.ts`:

```json
{
  "preface": ["…the first paragraph of the preface…", "…the second…"],
  "prefaceNotes": "…the first line of the notes…\n…the second…",
  "entries": {
    "abu-al-aswad": { "paragraphs": ["…", "…", "…"], "notes": "…" },
    "anbasa-al-fil": { "paragraphs": ["…", "…", "…", "…"] }
  },
  "places": { "Baghdad": "Bagdad", "Egypt": "Egypte" },
  "appendix": { "kuna": { "title": "…our heading of the part…", "paragraphs": ["…"], "notes": "…\n…" } },
  "closing": ["…"],
  "closingNotes": "…",
  "introduction": ["…our introduction to the book…"]
}
```

- **Per entry id** (the `id` in `tabaqat/<book>.json`): `paragraphs`, one string for each of the entry's English
  `paragraphs`, in their order; a sub-heading of the print (`"sub": true`) is a paragraph too. Optional: `notes` (the
  notes on the reading; shown in English while absent), `place` (only where `places` does not give it), `name` (only in
  a language whose glossary gives names a form of their own: tr, ru, ur, fa; else the transliteration stays).
- **The book's other parts**: `preface` and `closing` (the author's), `appendix` (the parts after the entries, by id,
  each with its `title`, our heading, and its paragraphs), `introduction` (ours, on the book's page). Optional, as an
  entry's `notes`: `prefaceNotes`, `closingNotes` and a part's `notes`, the notes on the print's readings, only where
  the book has them; they hold one line for each place, separated by `\n`, and the translation keeps the lines (as many
  as the English, each the translation of its line; "p. 444" as the language writes a page).
- **`places`**: the cities of the entries (`place`, as the rows and the entry's facts show them), once for the whole
  book: the English name as the book has it → the language's. A city the language writes the same needs no line.
- Every part present must be complete: as many paragraphs as the English (and notes as many lines), no empty string. A
  count that does not match, notes where the book has none, an id that is not in the book or a city it does not name is
  an error of the build (`npm run validate`).
- An Arabic file (`i18n/ar/tabaqat/<book>.json`) holds only `introduction` and `places`.

## Partial delivery

A file may hold any part of its book, and a translator delivers in parts: add entries to the file as they are done
(in the book's order or not). What the file does not hold stays in English: an untranslated entry shows our English
under the Arabic, as before. The Nuzha's entries are built in every language; the Bughya's (`entryLanguages: "en"`)
only in English, in Arabic and in the languages the entry is translated into: elsewhere the rows, the search and the
scholar pages link to the English entry, and the language menu leads to the entry's row in its section. A translated
entry counts as the language's own page (canonical, hreflang, sitemap: `lib/translated.ts`); the book's page once its
introduction, preface and closing are translated.

## Per entry

- Translate from our English, with the Arabic beside it: the English decides the reading, the Arabic the nuance; where
  they seem to differ, follow the English and say so in the hand-over, never in the text.
- Names as our English gives them, written as the language's `GLOSSARY.md` says (nl, fr, id: the transliteration
  without marks; tr, ru, ur, fa: the forms of their scholar pages); the same man always the same way.
- Verse as prose, as the English has it; no commentary, nothing added or left out; Qurʾān quotations as the English
  quotes them.
- The terms from the language's `packages/content/i18n/<code>/GLOSSARY.md` (in Dutch an entry is a "lemma" in the text,
  a "vermelding" in the interface); its Style for quotation marks, dates ("d." as the language writes it), and Latin
  letters: no marks the language does not write (ā ṣ ḥ ʿ ʾ become a i h and an apostrophe; French keeps â î û).
- The Arabic is never translated or changed: a reading that seems wrong goes to the hand-over, for the scan.
- A translation is a draft until a teacher has reviewed it (the About page says so; the entry's note on the print
  says the translation is ours).

## Checking

From `packages/content`:

```sh
node --experimental-strip-types scripts/check-locale.ts nl            # errors and how far the language is
node --experimental-strip-types scripts/check-locale.ts nl --tabaqat  # also every entry and part still in English
```

It reports, without writing anything (so it runs while others build): counts and ids as the build checks them, a
paragraph left in English (the same text, or English words in it), and Latin letters with marks the language does not
write. A file it passes builds. `npm run validate` (under `flock /tmp/nahwi-gen.lock`) writes the bundle
`generated/tabaqat-i18n.json`.

## The cost of the build

Measured on 6 December 2026 on the 2-CPU, 8 GB machine (`/usr/bin/time -v npm run build -w @nahwi/web`; Vercel's
Hobby build machine has the same 2 CPUs and 8 GB, and 45 minutes):

| Build | Pages | Time | Peak memory |
| --- | --- | --- | --- |
| Before (Bughya entries in English only) | 12,316 | 1:39 | 3.5 GB |
| Now (Bughya entries also in Arabic; Dutch sample) | 15,340 | 1:39 | 3.2 GB |
| Now, Node's default heap (about 2 GB on 8 GB, as on Vercel) | 15,340 | 2:00 | 2.9 GB |
| Whole Bughya translated into seven languages (dummy files), default heap | 30,775 | 2:23 | 3.0 GB |

Since 13 December 2026 the whole Bughya is translated into the seven languages (both books in all of them), and the
real build has the 30,775 pages measured above with the dummy files.

(The peak memory with the shell's `--max-old-space-size=8192` follows how lazily the collector runs, not what the
build needs; the default heap shows the need.) A fully translated Bughya in seven languages adds about 15,400 pages and
about 45 seconds, and fits in the default heap, because the bundle of the translations (`generated/tabaqat-i18n.json`,
some 17 MB then) is imported as text and parsed on first use (`?raw` in `packages/content/src/index.ts`): imported as a
JSON module it ran out of a 2 GB heap while the build loaded its config, before any page was made. Keep it so; if the
build grows past what fits, build the Bughya's translated entries of one language per deployment or split the bundle
per language, rather than leaving entries out.

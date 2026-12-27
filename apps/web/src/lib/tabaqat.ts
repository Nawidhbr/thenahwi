import { getBackground, getTabaqat, hasTabaqatEntry, tabaqatEntriesOf, tabaqatIn, TABAQAT_ORIGINAL, type BackgroundPerson, type TabaqatBook, type TabaqatBookIn, type TabaqatEntry } from "@nahwi/content";
import { fmt, LIVE_LOCALES, RTL, t } from "../i18n";
import { diedHijri, hijriCentury, honestDied, kbPath, lastPlace } from "./kb";

/**
 * The ṭabaqāt works on the site whole (packages/content/tabaqat/<id>.json; docs/tabaqat-pipeline.md): al-Sīrāfī's
 * Akhbār al-naḥwiyyīn al-Baṣriyyīn, Ibn al-Anbārī's Nuzhat al-alibbāʾ and al-Suyūṭī's Bughyat al-wuʿāt. The overview at /<locale>/tabaqat/, each book at
 * /<locale>/tabaqat/<book>/, each entry at /<locale>/tabaqat/<book>/<id>/ (al-Sīrāfī's and the Bughya's only in English,
 * in Arabic and in the languages they are translated into: `entryLanguages`, `entryLocale`), and the links from the scholars to their
 * entries. A book in a language is the English with that language's translation laid over it (`tabaqatIn`,
 * i18n/<code>/tabaqat/<book>.json); in Arabic, the print's own language, the pages show the Arabic alone (`arabicAlone`).
 */
export const AKHBAR_ID = "akhbar";
export const NUZHAT_ID = "nuzhat";
export const BUGHYA_ID = "bughya";
/** The books in the order the site shows them: by their authors' dates (al-Sīrāfī, Ibn al-Anbārī, al-Suyūṭī). */
export const BOOK_ORDER = [AKHBAR_ID, NUZHAT_ID, BUGHYA_ID];
/**
 * The books in the order the site shows them, in a language: what is translated into it laid over the English
 * (`tabaqatIn`), the rest in English.
 */
export const tabaqatBooks = (locale = "en"): TabaqatBookIn[] =>
  BOOK_ORDER.map((id) => getTabaqat().find((b) => b.id === id)).filter((b): b is TabaqatBook => !!b).map((b) => tabaqatIn(b, locale));
export const tabaqatBook = (id: string, locale = "en"): TabaqatBookIn | undefined => {
  const b = getTabaqat().find((x) => x.id === id);
  return b && tabaqatIn(b, locale);
};
export const nuzhat = (): TabaqatBookIn | undefined => tabaqatBook(NUZHAT_ID);
/** Whether a page shows the print's Arabic alone: in Arabic, which needs no translation of it (decisions 2026-12-06). */
export const arabicAlone = (locale: string) => locale === TABAQAT_ORIGINAL;

/** The photo of a book's pages (each book its own, from config/photos.ts). */
export const BOOK_PHOTO: Record<string, string> = { [AKHBAR_ID]: "carved-stucco-stars", [NUZHAT_ID]: "zellij-glazed-inscription", [BUGHYA_ID]: "stucco-script-interlace" };
/** About how many entries a book has in all, while it is being merged (the Bughya: the 2,209 of the lists). */
export const BOOK_SIZE: Record<string, number> = { [AKHBAR_ID]: 27, [NUZHAT_ID]: 181, [BUGHYA_ID]: 2200 };

/**
 * The book's own texts of the interface: the Nuzha's at the top of kb.tabaqat (the first book on the site), the Bughya's
 * under `bughya`, al-Sīrāfī's under `akhbar`.
 */
export function bookText(locale: string, b: Pick<TabaqatBook, "id">) {
  const T = t(locale).kb.tabaqat;
  const B = b.id === AKHBAR_ID ? T.akhbar : b.id === BUGHYA_ID ? T.bughya : T;
  return {
    title: B.title,
    description: B.description,
    lead: B.lead,
    summary: b.id === AKHBAR_ID ? T.akhbar.summary : b.id === BUGHYA_ID ? T.bughya.summary : T.overview.nuzhatSummary,
    introTitle: B.introTitle,
    entriesTitle: B.entriesTitle,
    entriesLead: B.entriesLead,
    entryTitle: B.entryTitle,
    entryDescription: B.entryDescription,
    closing: B.closing,
    readBookLead: B.readBookLead,
  };
}

/**
 * The language an entry's page is in: the reader's; for a book built in English only (`entryLanguages: "en"`, the
 * Bughya) the reader's only where the entry is there in it (Arabic, or translated: hasTabaqatEntry), else English.
 */
export const entryLocale = (b: Pick<TabaqatBook, "id" | "entryLanguages">, locale: string, e?: Pick<TabaqatEntry, "id">) =>
  b.entryLanguages !== "en" || (e && hasTabaqatEntry(locale, b.id, e.id)) ? locale : "en";
/** The languages an entry's page is built in. */
export const entryLanguagesOf = (b: Pick<TabaqatBook, "id" | "entryLanguages">, e: Pick<TabaqatEntry, "id">) => LIVE_LOCALES.filter((l) => entryLocale(b, l, e) === l);
/** The address of an entry's page: in the reader's language where it is built in it, else in English. */
export const entryHref = (b: Pick<TabaqatBook, "id" | "entryLanguages">, e: Pick<TabaqatEntry, "id">, locale: string) => kbPath.tabaqat(entryLocale(b, locale, e), b.id, e.id);

/** The scholar page an entry is tied to, in the reader's language. */
export function entryPerson(e: TabaqatEntry, locale: string): BackgroundPerson | undefined {
  return e.person ? getBackground(locale).people.find((p) => p.slug === e.person) : undefined;
}

/**
 * The death date of an entry's man: as the entry gives it, else as his page has it. The entry's Gregorian years are made
 * honest (`honestDied`): his page's year where it has the same Hijri year, else the two years the Hijri year falls in.
 */
export function entryDied(e: TabaqatEntry, person?: BackgroundPerson): string {
  return e.died ? honestDied(e.died, person?.died) : person?.died?.split(/ \(|;/)[0] ?? "";
}
/** The hijri year of that death, and its century (null when unknown). */
export const entryHijri = (e: TabaqatEntry, person?: BackgroundPerson) => diedHijri({ died: entryDied(e, person) });
export const entryCentury = (e: TabaqatEntry, person?: BackgroundPerson) => hijriCentury({ died: entryDied(e, person) });
/** His city: as the entry gives it, else the last place on his page. */
export const entryPlace = (e: TabaqatEntry, person?: BackgroundPerson) => e.place ?? (person ? lastPlace(person) : "");

/** A scholar's entries in the ṭabaqāt works, one per book (the first, should a book have more), in the site's order of the books. */
export function tabaqatEntriesFor(slug: string, locale: string): { book: TabaqatBookIn; entry: TabaqatEntry; href: string }[] {
  const hits = tabaqatEntriesOf(slug);
  return tabaqatBooks().flatMap((book) => {
    const hit = hits.find((x) => x.book.id === book.id);
    return hit ? [{ book, entry: hit.entry, href: entryHref(book, hit.entry, locale) }] : [];
  });
}
/** A scholar's entry in al-Sīrāfī's Akhbār, with its path (in English until the entries are translated). */
export function akhbarEntryOf(slug: string, locale: string): { entry: TabaqatEntry; href: string } | undefined {
  return tabaqatEntriesFor(slug, locale).find((x) => x.book.id === AKHBAR_ID);
}
/** A scholar's entry in the Nuzhat, with its path. */
export function nuzhatEntryOf(slug: string, locale: string): { entry: TabaqatEntry; href: string } | undefined {
  return tabaqatEntriesFor(slug, locale).find((x) => x.book.id === NUZHAT_ID);
}
/** A scholar's entry in the Bughya, with its path (in English until the entries are translated). */
export function bughyaEntryOf(slug: string, locale: string): { entry: TabaqatEntry; href: string } | undefined {
  return tabaqatEntriesFor(slug, locale).find((x) => x.book.id === BUGHYA_ID);
}

/**
 * The print's page in the scan: the scan's page viewer where it has one (`edition.pageUrl`, "{leaf}" counted from 0),
 * else the PDF opened at that page (PDF page = print page + offset).
 */
export const scanHref = (b: TabaqatBook, page: string | number) => {
  const pdf = Number(page) + b.edition.offset;
  return b.edition.pageUrl ? b.edition.pageUrl.replace("{leaf}", String(pdf - 1)) : `${b.edition.scan}#page=${pdf}`;
};

/**
 * A run of numbers ("53–57") kept left to right inside right-to-left text, where the dash between them would turn it
 * round ("57–53"): wrapped in the Unicode isolates LRI … PDI on a right-to-left page. `rangeVars` does the same for the
 * {from} and {to} of a template whose dash stands between them ("AH {from}–{to}").
 */
export const ltrRun = (s: string | number, locale: string) => (RTL.has(locale) ? `\u2066${s}\u2069` : String(s));
export const rangeVars = (from: string | number, to: string | number, locale: string) => (RTL.has(locale) ? { from: `\u2066${from}`, to: `${to}\u2069` } : { from, to });

/** The first page of an entry. */
export const firstPage = (e: TabaqatEntry) => e.pages.split("–")[0];
/** The last page of an entry. */
export const lastPage = (e: TabaqatEntry) => e.pages.split("–").at(-1) ?? e.pages;

/**
 * The sections of an alphabetical book (the Bughya: "بَابُ الْمُحَمَّدِينَ", then the letters), each on a page of its own
 * (/<locale>/tabaqat/<book>/section/<n>/, `[book]/section/[n].astro`), so that the book's page stays light: its page
 * has the index of the sections and a search of all the entries (`[book]/entries.json.ts`, scripts/tabaqat-search.js).
 * `tr` is the heading's transliteration and `short` the letter shown in the index (data, like the headings themselves).
 */
const SECTION_NAMES: Record<string, { tr: string; short: string }> = {
  "بَابُ الْمُحَمَّدِينَ": { tr: "Bāb al-Muḥammadīn", short: "مُحَمَّد" },
  "بَابُ الْأَحْمَدِينَ": { tr: "Bāb al-Aḥmadīn", short: "أَحْمَد" },
  "حَرْفُ الْهَمْزَةِ": { tr: "Ḥarf al-hamza", short: "أ" },
  "حَرْفُ الْبَاءِ": { tr: "Ḥarf al-bāʾ", short: "ب" },
  "حَرْفُ التَّاءِ": { tr: "Ḥarf al-tāʾ", short: "ت" },
  "حَرْفُ الثَّاءِ": { tr: "Ḥarf al-thāʾ", short: "ث" },
  "حَرْفُ الْجِيمِ": { tr: "Ḥarf al-jīm", short: "ج" },
  "حَرْفُ الْحَاءِ": { tr: "Ḥarf al-ḥāʾ", short: "ح" },
  "حَرْفُ الْخَاءِ": { tr: "Ḥarf al-khāʾ", short: "خ" },
  "حَرْفُ الدَّالِ": { tr: "Ḥarf al-dāl", short: "د" },
  "حَرْفُ الذَّالِ": { tr: "Ḥarf al-dhāl", short: "ذ" },
  "حَرْفُ الرَّاءِ": { tr: "Ḥarf al-rāʾ", short: "ر" },
  "حَرْفُ الزَّايِ": { tr: "Ḥarf al-zāy", short: "ز" },
  "حَرْفُ السِّينِ": { tr: "Ḥarf al-sīn", short: "س" },
  "بَابُ الشِّينِ": { tr: "Bāb al-shīn", short: "ش" },
  "بَابُ الصَّادِ": { tr: "Bāb al-ṣād", short: "ص" },
  "حَرْفُ الضَّادِ": { tr: "Ḥarf al-ḍād", short: "ض" },
  "حَرْفُ الطَّاءِ": { tr: "Ḥarf al-ṭāʾ", short: "ط" },
  "بَابُ الظَّاءِ": { tr: "Bāb al-ẓāʾ", short: "ظ" },
  "بَابُ الْعَيْنِ": { tr: "Bāb al-ʿayn", short: "ع" },
  "بَابُ الْغَيْنِ الْمُعْجَمَةِ": { tr: "Bāb al-ghayn al-muʿjama", short: "غ" },
  "بَابُ الْفَاءِ": { tr: "Bāb al-fāʾ", short: "ف" },
  "بَابُ الْقَافِ": { tr: "Bāb al-qāf", short: "ق" },
  "بَابُ الْكَافِ": { tr: "Bāb al-kāf", short: "ك" },
  "بَابُ اللَّامِ": { tr: "Bāb al-lām", short: "ل" },
  "بَابُ الْمِيمِ": { tr: "Bāb al-mīm", short: "م" },
  "بَابُ النُّونِ": { tr: "Bāb al-nūn", short: "ن" },
  "بَابُ الْوَاوِ": { tr: "Bāb al-wāw", short: "و" },
  "بَابُ الْهَاءِ": { tr: "Bāb al-hāʾ", short: "ه" },
  "بَابُ الْيَاءِ": { tr: "Bāb al-yāʾ", short: "ي" },
};
export interface TabaqatSection {
  /** Its number in the book's order, from 1: its address. */
  n: number;
  arabic: string;
  tr: string;
  short: string;
  entries: TabaqatEntry[];
  /** The numbers of its first and last entry, and the pages of the print it fills. */
  from: number;
  to: number;
  pages: string;
}
const sectionCache = new WeakMap<TabaqatBook, TabaqatSection[]>();
/** The sections of a book, in its order; none for a book in order of death. */
export function bookSections(b: TabaqatBook): TabaqatSection[] {
  if (b.order !== "alphabetical") return [];
  const cached = sectionCache.get(b);
  if (cached) return cached;
  const out: TabaqatSection[] = [];
  for (const e of b.entries) {
    const arabic = e.section ?? "";
    const last = out[out.length - 1];
    if (last && last.arabic === arabic) last.entries.push(e);
    else out.push({ n: out.length + 1, arabic, tr: SECTION_NAMES[arabic]?.tr ?? "", short: SECTION_NAMES[arabic]?.short ?? arabic, entries: [e], from: 0, to: 0, pages: "" });
  }
  for (const s of out) {
    s.from = s.entries[0].n;
    s.to = s.entries[s.entries.length - 1].n;
    const p1 = firstPage(s.entries[0]);
    const p2 = lastPage(s.entries[s.entries.length - 1]);
    s.pages = p1 === p2 ? p1 : `${p1}–${p2}`;
  }
  sectionCache.set(b, out);
  return out;
}
/** The address of a section's page. */
export const sectionHref = (locale: string, b: Pick<TabaqatBook, "id">, n: number) => `/${locale}/tabaqat/${b.id}/section/${n}/`;
/** The address of a part after the entries (the Bughya's lists and its chapter of hadiths: `[book]/appendix/[part].astro`). */
export const appendixHref = (locale: string, b: Pick<TabaqatBook, "id">, id: string) => `/${locale}/tabaqat/${b.id}/appendix/${id}/`;
/** The section an entry stands in. */
export const sectionOf = (b: TabaqatBook, e: Pick<TabaqatEntry, "n">) => bookSections(b).find((s) => e.n >= s.from && e.n <= s.to);
/** Where an entry stands in its book's list: its row on the section's page, or on the book's page. */
export const entryInList = (b: TabaqatBook, e: Pick<TabaqatEntry, "n" | "id">, locale: string) => {
  const s = sectionOf(b, e);
  return `${s ? sectionHref(locale, b, s.n) : kbPath.tabaqat(locale, b.id)}#e-${e.id}`;
};

/** The name an entry's page is titled by: as the print heads it on an Arabic page, else its name in the language. */
export const entryTitleName = (e: Pick<TabaqatEntry, "name" | "heading">, locale: string) => (arabicAlone(locale) ? e.heading : e.name);

const titleNames = new Map<string, Map<string, number>>();
/** How many entries of all the ṭabaqāt books are titled by this name in a language (cached per language). */
export function entriesNamed(name: string, locale: string): number {
  let counts = titleNames.get(locale);
  if (!counts) {
    counts = new Map();
    for (const b of tabaqatBooks(locale)) for (const e of b.entries) counts.set(entryTitleName(e, locale), (counts.get(entryTitleName(e, locale)) ?? 0) + 1);
    titleNames.set(locale, counts);
  }
  return counts.get(name) ?? 0;
}

/**
 * The search title of an entry's page: the name and the book ("<name> in Nuzhat al-alibbāʾ") when that fits in 65
 * characters, else the name alone. A name alone that another entry has too (the same man in the other book, or a name
 * the print gives twice) would give two pages one title, so then the name is cut at a word, with "…", for the book to
 * fit, and `suffix` (the entry's number, for a name given twice in one book) follows it.
 */
export function entryPageTitle(withBook: (name: string) => string, name: string, shared: boolean, suffix = "", max = 65): string {
  const full = withBook(name + suffix);
  if (full.length <= max || !shared) return full.length <= max ? full : name + suffix;
  const words = name.split(" ");
  while (words.length > 1) {
    words.pop();
    const cut = withBook(`${words.join(" ").replace(/[,;:]$/, "")}…${suffix}`);
    if (cut.length <= max) return cut;
  }
  return withBook(`${words[0]}…${suffix}`);
}

/** The search title of an entry's page in a language (pages/[locale]/tabaqat/[book]/[id].astro), unique among all entries. */
export function entrySearchTitle(book: TabaqatBookIn, e: TabaqatEntry, locale: string): string {
  const name = entryTitleName(e, locale);
  const twice = book.entries.filter((x) => entryTitleName(x, locale) === name).length > 1;
  const n = new Intl.NumberFormat(locale).format(e.n);
  const suffix = twice ? ` (${fmt(t(locale).kb.tabaqat.entryN, { n })})` : "";
  return entryPageTitle((x) => fmt(bookText(locale, book).entryTitle, { name: x }), name, entriesNamed(name, locale) > 1, suffix);
}

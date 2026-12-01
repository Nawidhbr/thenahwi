import { getBackground, getCatalogue, type BackgroundArticle, type BackgroundPerson } from "@nahwi/content";
import { PHOTOS } from "../config/photos";
import kbBooks from "../config/kb-books.json";
import { diedYear, shortName } from "./background";
import { fmt, t } from "../i18n";

/**
 * The knowledge base: its books, sections, photos and paths.
 * Names and titles here are data (transliterations, Arabic); interface text lives in the `kb` dictionary.
 */
export interface KbBook {
  id: string;
  title: string;
  fullTitle: string;
  arabic: string;
  author: string;
  authorSlug: string;
  died: string;
  photo: string;
  /** The sciences it teaches (lib/sciences.ts), shown as tags. */
  sciences: string[];
}

/** The handbooks, in the order they were written (config/kb-books.json, so the content check can read the same list). */
export const KB_BOOKS: KbBook[] = kbBooks;
export const kbBook = (id: string) => KB_BOOKS.find((b) => b.id === id);
export const ROMAN = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X"];

/** The sections besides the books, with their Arabic heading (always set in Kufi) and their photo. */
export const KB_SECTIONS = {
  nahw: { arabic: "عَنِ النَّحْوِ وَالصَّرْف", photo: "blue-mosaic-inscription" },
  curricula: { arabic: "المَناهِج", photo: "shahada-over-door" },
  books: { arabic: "المَكْتَبَة", photo: "painted-arch-panel" },
  scholars: { arabic: "الأَعْلام", photo: "stone-inscription" },
  generations: { arabic: "طَبَقَاتُ النَّحْوِيِّين", photo: "painted-chamber-gold-script" },
  tabaqat: { arabic: "طَبَقَاتُ النُّحَاة", photo: "zellij-glazed-inscription" },
  news: { arabic: "الجَدِيد", photo: "gilded-wall-inscriptions" },
  glossary: { arabic: "مُعْجَمُ النَّحْوِ وَالصَّرْف", photo: "tiled-portal-verse" },
  study: { arabic: "ادْرُسْ دَرْسًا دَرْسًا", photo: "tile-niche-inscription" },
} as const;
export type KbSection = keyof typeof KB_SECTIONS;

/** A photo for an item that has none of its own: the same item always gets the same photo. */
export function photoFor(key: string, avoid: string[] = []): string {
  const pool = PHOTOS.map((p) => p.slug).filter((s) => !avoid.includes(s));
  let h = 0;
  for (const c of key) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  return pool[h % pool.length];
}
export const photoInfo = (slug: string) => PHOTOS.find((p) => p.slug === slug);

/** Paths of the knowledge base. */
export const kbPath = {
  home: (l: string) => `/${l}/`,
  nahw: (l: string, slug?: string) => `/${l}/nahw/${slug ? `${slug}/` : ""}`,
  curricula: (l: string, slug?: string) => `/${l}/curricula/${slug ? `${slug}/` : ""}`,
  books: (l: string) => `/${l}/books/`,
  book: (l: string, id: string) => `/${l}/books/${id}/`,
  bookArticle: (l: string, id: string, slug: string) => `/${l}/books/${id}/${slug}/`,
  catalogue: (l: string, id: string) => `/${l}/books/${id}/catalogue/`,
  scholars: (l: string) => `/${l}/scholars/`,
  scholar: (l: string, slug: string) => `/${l}/scholars/${slug}/`,
  generations: (l: string, hash = "") => `/${l}/scholars/generations/${hash ? `#${hash}` : ""}`,
  /** The ṭabaqāt: the overview of the books, a book (/tabaqat/nuzhat/), an entry (/tabaqat/nuzhat/<id>/). */
  tabaqat: (l: string, book?: string, id?: string) => `/${l}/tabaqat/${book ? `${book}/` : ""}${book && id ? `${id}/` : ""}`,
  news: (l: string) => `/${l}/news/`,
  glossary: (l: string, slug?: string) => `/${l}/glossary/${slug ? `${slug}/` : ""}`,
  study: (l: string) => `/${l}/study/`,
};

/** Where an article lives: its section page and its own URL. */
export function articleHref(l: string, a: Pick<BackgroundArticle, "book" | "slug">) {
  if (a.book === "nahw") return kbPath.nahw(l, a.slug);
  if (a.book === "curricula") return kbPath.curricula(l, a.slug);
  return kbPath.bookArticle(l, a.book, a.slug);
}

/** The articles of one section or book, in reading order. */
export const articlesOf = (l: string, section: string) => getBackground(l).articles.filter((a) => a.book === section).sort((a, b) => a.order - b.order);

/** The photo of an article: its book's, or one of its own for the general sections. */
export function articlePhoto(a: Pick<BackgroundArticle, "book" | "slug">) {
  const book = kbBook(a.book);
  return book ? book.photo : photoFor(a.slug, [KB_SECTIONS.nahw.photo, KB_SECTIONS.curricula.photo]);
}

/** A scholar's photo: the photo of the first book they belong to, else one of their own. */
export function scholarPhoto(p: Pick<BackgroundPerson, "books" | "slug">) {
  const b = p.books.map(kbBook).find(Boolean);
  return b ? b.photo : photoFor(p.slug);
}

/** Catalogue counts of a book by kind. */
export function catalogueCounts(id: string) {
  const all = getCatalogue(id);
  const by = (k: string[]) => all.filter((e) => k.includes(e.kind)).length;
  return { all: all.length, sharh: by(["sharh"]), hashiya: by(["hashiya"]), other: by(["taliq", "nazm", "edition", "other", "mukhtasar", "iraab"]), translation: by(["translation"]), modern: by(["modern"]) };
}

/** The century (CE) a person died in, for grouping; null when unknown. */
export function century(p: BackgroundPerson): number | null {
  const y = diedYear(p);
  if (y === 99999) return null;
  return y < 0 ? -Math.ceil(-y / 100) : Math.floor(y / 100) + 1;
}

export { shortName, diedYear };

/**
 * The hijri year a person died, from the date as written ("180/796", "ca. 311/923", "before 90/708, or 129/746": the first
 * year before a slash); null when there is none.
 */
export function diedHijri(p: Pick<BackgroundPerson, "died">): number | null {
  const m = (p.died ?? "").match(/(\d{1,4})\s*\/\s*\d/);
  return m ? Number(m[1]) : null;
}
/**
 * The Gregorian years a Hijri year falls in (the tabular calendar, within a day or two of the sighted months; years
 * before 15 October 1582 in the Julian calendar, as historians write them): [first, last], the same year when the Hijri
 * year lies inside one.
 */
export function hijriYearSpan(h: number): [number, number] {
  // The Julian day of 1 Muḥarram of year y, and the calendar year of a Julian day.
  const start = (y: number) => 1948439 + (y - 1) * 354 + Math.floor((3 + 11 * y) / 30);
  const yearOf = (jd: number) => {
    let a = jd;
    if (jd >= 2299161) {
      const alpha = Math.floor((jd - 1867216.25) / 36524.25);
      a = jd + 1 + alpha - Math.floor(alpha / 4);
    }
    const b = a + 1524;
    const c = Math.floor((b - 122.1) / 365.25);
    const e = Math.floor((b - Math.floor(365.25 * c)) / 30.6001);
    return (e < 14 ? e - 1 : e - 13) > 2 ? c - 4716 : c - 4715;
  };
  return [yearOf(start(h)), yearOf(start(h + 1) - 1)];
}

/** Two Gregorian years as a span: "1273–74", in full when more than the last two digits change ("1299–1300"). */
export const yearSpan = (a: number, b: number) => {
  const x = String(a), y = String(b);
  return a === b ? x : x.length === y.length && x.slice(0, -2) === y.slice(0, -2) ? `${x}–${y.slice(-2)}` : `${x}–${y}`;
};

/**
 * A date of death with honest Gregorian years. A ṭabaqāt work gives only the Hijri year, so a Gregorian year beside it
 * that is one of the two its Hijri year falls in (as a converter writes it, from the year's start) says more than the
 * source does: "672/1273" becomes "672/1273–74" (Muḥarram 672 is July 1273, Dhū l-Ḥijja June 1274). Where the man's
 * own page knows the year ("672/1274", from a source with the month), that year is used. A pair inside a range
 * ("540/1145–550/1155"), a span already written or a year that fits neither stays as written.
 */
export function honestDied(died: string, known?: string): string {
  const own = new Map<string, string>();
  for (const m of (known ?? "").matchAll(/(?<![\d/–-])(\d{1,4})\/(?:\d{1,2} [A-Z][a-z]+ )?(\d{3,4})(?![\d/–-])/g)) if (!own.has(m[1])) own.set(m[1], m[2]);
  return died.replace(/(?<![\d/–-])(\d{1,4})\/(\d{3,4})(?![\d/–-])/g, (pair, h: string, g: string) => {
    const [a, b] = hijriYearSpan(Number(h));
    const mine = own.get(h);
    if (mine && (Number(mine) === a || Number(mine) === b)) return `${h}/${mine}`;
    if (Number(g) !== a && Number(g) !== b) return pair;
    return `${h}/${yearSpan(a, b)}`;
  });
}

/** The hijri century of a death (AH 1–100 is the first); from "early 8th/14th century" too. Null when unknown. */
export function hijriCentury(p: Pick<BackgroundPerson, "died">): number | null {
  const y = diedHijri(p);
  if (y !== null) return Math.max(1, Math.ceil(y / 100));
  const c = (p.died ?? "").match(/(\d{1,2})(?:st|nd|rd|th)\s*\/\s*\d{1,2}(?:st|nd|rd|th) century/);
  return c ? Number(c[1]) : null;
}
/** The city a person is placed at in lists: the last of his places (where he died or ended), without its note in brackets. */
export const lastPlace = (p: Pick<BackgroundPerson, "places">) => (p.places.at(-1) ?? "").replace(/\s*\(.*\)\s*$/, "");
/** The Arabic headings of al-Zubaydī's lists (data, always set in Kufi). */
export const TABAQA_ARABIC: Record<string, string> = {
  "basra-nahw": "النَّحْوِيُّونَ البَصْرِيُّون",
  "kufa-nahw": "النَّحْوِيُّونَ الكُوفِيُّون",
  "basra-lugha": "اللُّغَوِيُّونَ البَصْرِيُّون",
  "kufa-lugha": "اللُّغَوِيُّونَ الكُوفِيُّون",
  egypt: "النَّحْوِيُّونَ المِصْرِيُّون",
  qayrawan: "النَّحْوِيُّونَ القَرَوِيُّون",
  andalus: "النَّحْوِيُّونَ الأَنْدَلُسِيُّون",
};

/** A short death date for labels: "766/1365" out of "Ramaḍān 766/1365 (other sources: …)"; otherwise the text before any note. */
export function shortDied(d?: string, locale = "en"): string {
  if (!d) return "";
  // "16 Dhū l-Qaʿda 766/4 August 1365" → "766/1365"; "909/1503–4" stays.
  // Also "Rabīʿ I or II 298/November–December 910" → "298/910".
  const m = d.match(/(ca\. )?(\d{1,4})\s*\/\s*(?:\d{1,2}\s+)?(?:[^\d/]+?\s)?(\d{3,4}(?:[–-]\d{1,4})?)/);
  const s = m ? `${m[1] ?? ""}${m[2]}/${m[3]}` : d.split(/ \(|;|,/)[0];
  return locale === "en" ? s : diedLocal(s, locale);
}

const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

/**
 * A short date of death in the reader's language: a full Gregorian date ("19 December 1893") in its own form, any other
 * date with an English month name as its year, "ca." and the eras (BCE, CE) from `book` in the UI dictionary. Hijri/
 * Gregorian pairs stay as they are (scripts/calendar.js shows them); a century in words stays in English for now.
 */
function diedLocal(s: string, locale: string): string {
  const B = t(locale).book;
  const full = s.match(new RegExp(`^(\\d{1,2}) (${MONTHS.join("|")}) (\\d{4})$`));
  if (full) {
    try {
      return new Intl.DateTimeFormat(`${locale}-u-ca-gregory`, { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(Date.UTC(Number(full[3]), MONTHS.indexOf(full[2]), Number(full[1])));
    } catch {
      return s;
    }
  }
  let core = s;
  if (new RegExp(`\\b(${MONTHS.join("|")})\\b`).test(core)) core = core.match(/(\d{4})(?!.*\d{4})/)?.[1] ?? core;
  const circa = /^ca\. /.test(core);
  core = core.replace(/^ca\. /, "");
  const era = core.match(/^([\d–-]+) (BCE|CE)$/);
  if (era) core = fmt(era[2] === "BCE" ? B.bce : B.ceYear, { y: era[1] });
  return circa ? `${B.circa} ${core}` : core;
}

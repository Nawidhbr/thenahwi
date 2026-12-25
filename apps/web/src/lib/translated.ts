import { getBackground, getLibrary, getPrimers, getTabaqat, hasBackgroundTranslation, hasPrimerTranslation, hasLibraryTranslation, hasTabaqatAppendix, hasTabaqatBookTexts, hasTabaqatEntry } from "@nahwi/content";

/**
 * Whether a page exists in its own language, or still shows the English text (the knowledge base is translated later).
 * Untranslated pages stay readable, but point their canonical at the English page, carry no hreflang and stay out of the sitemap,
 * so that search engines do not see eight copies of the same text.
 * `path` is the path within the locale, e.g. "/scholars/sibawayh/".
 */
const KB = /^\/(nahw|curricula|books|scholars|news|updates|glossary|tabaqat)\//;
export function isTranslated(locale: string, path: string): boolean {
  if (locale === "en") return true;
  // A book of the study portal and its lessons are translated book by book, after the interface (docs/i18n.md): until
  // a lesson's translation is there, its page shows the English lesson, and counts as English.
  const study = path.match(/^\/study\/([^/]+)\/(?:(\d+)\/)?$/);
  if (study && getPrimers().some((p) => p.id === study[1])) return hasPrimerTranslation(locale, study[1], study[2] ? Number(study[2]) : undefined);
  if (path !== "/" && !KB.test(path)) return true; // the study portal, about, privacy: translated with the interface
  const parts = path.split("/").filter(Boolean);
  // The generations of the grammarians gather every scholar, like the scholars page.
  if (parts[0] === "scholars" && parts[1] === "generations" && parts.length === 2) return groupTranslated(locale, () => true, () => false);
  if (parts[0] === "scholars" && parts.length === 2) return hasBackgroundTranslation(locale, "people", parts[1]);
  if (parts[0] === "glossary") {
    const concepts = getBackground("en").concepts;
    return parts.length === 2 ? hasBackgroundTranslation(locale, "concepts", parts[1]) : concepts.length > 0 && concepts.every((c) => hasBackgroundTranslation(locale, "concepts", c.slug));
  }
  const articleSlug = (parts[0] === "nahw" || parts[0] === "curricula") && parts.length === 2 ? parts[1] : parts[0] === "books" && parts.length === 3 && parts[2] !== "catalogue" ? parts[2] : undefined;
  if (articleSlug && getBackground("en").articles.some((a) => a.slug === articleSlug)) return hasBackgroundTranslation(locale, "articles", articleSlug);
  // A page that only gathers translated pages is translated too: the home page, the scholars, the sections and the handbooks.
  if (parts.length === 0) return groupTranslated(locale, () => true, () => true);
  if (parts[0] === "scholars" && parts.length === 1) return groupTranslated(locale, () => true, () => false);
  if ((parts[0] === "nahw" || parts[0] === "curricula") && parts.length === 1) return groupTranslated(locale, () => false, (a) => a.book === parts[0]);
  if (parts[0] === "books" && parts.length === 2 && handbooks().has(parts[1])) return groupTranslated(locale, (p) => p.books.includes(parts[1]), (a) => a.book === parts[1]);
  // A book of the library, once its summary is translated; the books page once every book on it is.
  if (parts[0] === "books" && parts.length === 2 && getLibrary().some((b) => b.id === parts[1])) return hasLibraryTranslation(locale, parts[1]);
  if (parts[0] === "books" && parts.length === 1) return getLibrary().every((b) => hasLibraryTranslation(locale, b.id)) && [...handbooks()].every((h) => isTranslated(locale, `/books/${h}/`));
  if (parts[0] === "tabaqat") return tabaqatTranslated(locale, parts.slice(1));
  return false; // catalogues, the commentaries' editions pages and news: English
}

/**
 * The ṭabaqāt (docs/tabaqat-pipeline.md, "Translating the ṭabaqāt"): an entry or a part after the entries once it is
 * translated (in Arabic, the print's own language, always); a book's page and its sections once our introduction and the
 * author's preface and closing are; the overview once both books' pages are.
 */
function tabaqatTranslated(locale: string, [book, part, id]: string[]): boolean {
  const books = getTabaqat();
  if (!book) return books.length > 0 && books.every((b) => hasTabaqatBookTexts(locale, b));
  const b = books.find((x) => x.id === book);
  if (!b) return false;
  if (!part || part === "section") return hasTabaqatBookTexts(locale, b);
  if (part === "appendix") return !!id && hasTabaqatAppendix(locale, book, id);
  return hasTabaqatEntry(locale, book, part);
}

type En = ReturnType<typeof getBackground>;
/** The six handbooks: every `book` of an article except the two sections. */
const handbooks = () => new Set(getBackground("en").articles.map((a) => a.book).filter((b) => b !== "nahw" && b !== "curricula"));
/** Whether every scholar and article a page gathers (at least one) has its translation. */
function groupTranslated(locale: string, person: (p: En["people"][number]) => boolean, article: (a: En["articles"][number]) => boolean): boolean {
  const en = getBackground("en");
  const people = en.people.filter(person);
  const articles = en.articles.filter(article);
  if (!people.length && !articles.length) return false;
  return people.every((p) => hasBackgroundTranslation(locale, "people", p.slug)) && articles.every((a) => hasBackgroundTranslation(locale, "articles", a.slug));
}

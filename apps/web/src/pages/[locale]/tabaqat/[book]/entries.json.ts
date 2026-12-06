import type { APIRoute } from "astro";
import type { TabaqatBook } from "@nahwi/content";
import { LIVE_LOCALES, t } from "../../../../i18n";
import { bookSections, entryCentury, entryDied, entryHijri, entryLocale, entryPerson, entryPlace, tabaqatBooks } from "../../../../lib/tabaqat";

/**
 * The entries of an alphabetical ṭabaqāt book (the Bughya), for the search of the whole book on its page
 * (scripts/tabaqat-search.js): the book's own page lists only its sections, each section a page of its own. One array
 * per entry, to keep the file small: [n, id, name, Arabic heading, year of death as shown, hijri century (0 when
 * unknown), city, pages, section, other names to search by, 1 when the entry's page is in this language (else 0: it
 * opens in English; `entryLocale`)]. The names and cities as the language has them (`tabaqatBooks(locale)`).
 */
export function getStaticPaths() {
  return LIVE_LOCALES.flatMap((locale) => tabaqatBooks(locale).filter((b) => b.order === "alphabetical").map((book) => ({ params: { locale, book: book.id }, props: { book } })));
}

export const GET: APIRoute = ({ params, props }) => {
  const locale = params.locale as string;
  const book = (props as { book: TabaqatBook }).book;
  const circa = t(locale).book.circa;
  const sections = bookSections(book);
  const rows = book.entries.map((e) => {
    const person = entryPerson(e, locale);
    const died = entryDied(e, person);
    const year = entryHijri(e, person) !== null ? died.split(/[,;(]/)[0].replace(/^ca\. /, `${circa} `).trim() : "";
    const section = sections.find((s) => e.n >= s.from && e.n <= s.to)?.n ?? 0;
    const also = [person?.known, person?.name].filter((x) => x && x !== e.name).join(" ");
    return [e.n, e.id, e.name, e.heading, year, entryCentury(e, person) ?? 0, entryPlace(e, person), e.pages, section, also, entryLocale(book, locale, e) === locale ? 1 : 0];
  });
  return new Response(JSON.stringify(rows), { headers: { "Content-Type": "application/json; charset=utf-8" } });
};

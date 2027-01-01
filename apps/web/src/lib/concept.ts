import { getPrimers, primerIn, type BackgroundConcept, type Primer } from "@nahwi/content";
import { fmt } from "../i18n";
import { primerLessonPath } from "./course";

/** What a concept of the glossary takes from the books: the lessons on it, passages of the originals, questions. */
type PrimerLesson = Primer["parts"][number]["lessons"][number];
export interface LessonOf {
  book: Primer;
  lesson: PrimerLesson;
  href: string;
}

const places = new Map<string, { p: Primer; part: number; l: PrimerLesson }>();
const place = (book: string, n: number) => {
  if (places.size === 0) for (const p of getPrimers()) p.parts.forEach((x, part) => x.lessons.forEach((l) => places.set(`${p.id}/${l.n}`, { p, part, l })));
  return places.get(`${book}/${n}`);
};
/** One lesson of a book in a language, without translating the whole book for it. */
export function lessonIn(book: string, n: number, locale: string): LessonOf | undefined {
  const at = place(book, n);
  if (!at) return undefined;
  const { p, part, l } = at;
  const one = primerIn({ ...p, parts: [{ ...p.parts[part], lessons: [l] }] }, locale);
  return { book: one, lesson: one.parts[0].lessons[0], href: primerLessonPath(locale, book, n) };
}
const lessonsOf = (list: { book: string; lesson: number }[], locale: string) => list.map((x) => lessonIn(x.book, x.lesson, locale)).filter((x): x is LessonOf => !!x);
/** The lessons on a concept, in the order given. */
export const conceptLessons = (c: BackgroundConcept, locale: string) => lessonsOf(c.lessons, locale);
/**
 * The passages of the originals, each with its translation in the page's language; one that is not translated yet is left
 * out. An Arabic page shows the original alone, and so does a Persian book on a Persian page.
 */
export const conceptPassages = (c: BackgroundConcept, locale: string) =>
  c.passages.flatMap((x) => {
    const at = lessonIn(x.book, x.lesson, locale);
    const text = at?.lesson.text[x.text];
    if (!at || !text) return [];
    const readable = locale === "en" || locale === "ar" || text.lang === locale || at.book.textEdition?.language === locale;
    return readable ? [{ ...at, text }] : [];
  });
/** The questions, by id (`<book>-<lesson>-<n>`). */
export const conceptQuestions = (c: BackgroundConcept, locale: string) =>
  c.quiz.flatMap((id) => {
    const m = /^([a-z]+)-(\d+)-\d+$/.exec(id);
    const q = m && lessonIn(m[1], Number(m[2]), locale)?.lesson.quiz.find((x) => x.id === id);
    return q ? [q] : [];
  });

/** Arabic letters as readers type them: without the vowel marks. */
const bare = (s: string) => s.normalize("NFC").replace(/[\u064B-\u0652\u0670\u0640]/g, "");
/** The word as readers of Latin letters type it: the transliteration without the article, with a capital. */
export const shortTerm = (c: Pick<BackgroundConcept, "transliteration">) => {
  const x = c.transliteration.replace(/^al-/, "");
  return x.replace(/^([ʿʾ'’‘]*)(\p{L})/u, (_, a: string, b: string) => a + b.toLocaleUpperCase("en"));
};

/**
 * The search title of a concept: its name in the page's language with the Arabic term in Latin letters (people look for
 * "broken plural" as much as for "jam' taksir"), and what the page gives. The longest of the forms that fits what a
 * result shows (65 characters). In English without the article, in Arabic letters without the vowel marks: as typed.
 */
export function conceptTitle(c: BackgroundConcept, G: { pageTitle: string; pageTitleShort: string }, locale: string): string {
  if (c.title) return c.title;
  const typed = locale === "en" ? c.name.replace(/^The (\p{L})/u, (_, a: string) => a.toLocaleUpperCase("en")) : c.name;
  const name = bare(typed);
  return [fmt(G.pageTitle, { name }), fmt(G.pageTitleShort, { name }), name].find((x) => x.length <= 65) ?? shortTerm(c);
}
/** The description for a search result: the definition, and what else the page has where there is room. */
export function conceptDescription(c: BackgroundConcept, more: string): string {
  const both = `${c.definition} ${more}`;
  return c.recognise.length > 0 && both.length <= 158 ? both : c.definition;
}

import type { TabaqatBook, TabaqatEntry, Curriculum, Reviews, ReviewState, Primer, PrimerTranslation, LessonDiagram, FigureTree, LibraryBook, NewsItem, Background, BackgroundArticle, BackgroundConcept, BackgroundPerson, CatalogueEntry, Commentary, ExerciseSet, Glossary, LocaleBundle, Matn, Quiz, Term } from "./schema.ts";
import terms from "../generated/terms.json" with { type: "json" };
import matn from "../generated/matn.json" with { type: "json" };
import exercises from "../generated/exercises.json" with { type: "json" };
import i18n from "../generated/i18n.json" with { type: "json" };
import glossaries from "../generated/glossary.json" with { type: "json" };
import quizData from "../generated/quizzes.json" with { type: "json" };
import commentaryData from "../generated/commentaries.json" with { type: "json" };
import backgroundData from "../generated/background.json" with { type: "json" };
import catalogueData from "../generated/catalogue.json" with { type: "json" };
import primerData from "../generated/primers.json" with { type: "json" };
import newsData from "../generated/news.json" with { type: "json" };
import libraryData from "../generated/library.json" with { type: "json" };
import libraryI18n from "../generated/library-i18n.json" with { type: "json" };
import curriculumData from "../generated/curriculum.json" with { type: "json" };
import reviewData from "../generated/reviews.json" with { type: "json" };
import tabaqatData from "../generated/tabaqat.json" with { type: "json" };
// The translations of the ṭabaqāt are read as text and parsed on first use: as a JSON module, a fully translated Bughya
// in seven languages (some 17 MB) made the build run out of memory before it began (docs/tabaqat-pipeline.md, "The cost
// of the build"); as one string it costs little more than its size.
import tabaqatI18nText from "../generated/tabaqat-i18n.json?raw";
// The translations of the books' lessons likewise: with al-Kāfiya, al-Shāfiya and the Alfiyya whole in every language
// they are some 68 MB (28 December 2026).
import primerI18nText from "../generated/primer-i18n.json?raw";
import { TABAQAT_ORIGINAL, type TabaqatParagraph, type TabaqatTranslation } from "./schema.ts";

export * from "./schema.ts";

/**
 * All terms, validated. The bundle is written by `npm run validate -w @nahwi/content`,
 * which fails on any content error, so the site never builds on broken content.
 */
export function getTerms(): Term[] {
  return terms as Term[];
}

/** The matn of the Īsāghūjī, validated against the terms. */
export function getMatn(): Matn {
  return matn as Matn;
}

/** The hand-written exercise sets, one per chapter. */
export function getExerciseSets(): ExerciseSet[] {
  return exercises as ExerciseSet[];
}

/** Languages besides English whose translation is complete. */
export function getReadyLocales(): string[] {
  return (i18n as { ready: string[] }).ready;
}

/** Everything translated into one language, or null for English or an unfinished language. */
export function getLocaleBundle(code: string): LocaleBundle | null {
  return ((i18n as { bundles: Record<string, LocaleBundle> }).bundles[code] ?? null);
}

/** The word explanations of one language (empty when it has none). */
export function getGlossary(code: string): Glossary {
  return (glossaries as Record<string, Glossary>)[code] ?? { entries: [] };
}

/**
 * The questions of a test in a language: in English all of them; elsewhere only the translated ones, so a test never
 * mixes languages (new questions are written in English first and join a language once translated). A test with
 * nothing translated yet stays in English.
 */
export function ownItems<T>(items: T[], translated: (item: T, i: number) => T | null, code: string): T[] {
  if (code === "en") return items;
  const own = items.flatMap((x, i) => {
    const t = translated(x, i);
    return t ? [t] : [];
  });
  return own.length ? own : items;
}

/** The test of one term in a language (see ownItems), or null if it has none yet. */
export function getQuiz(slug: string, code = "en"): Quiz | null {
  const data = quizData as { quizzes: Quiz[]; translations: Record<string, Record<string, { prompt: string; options: string[]; explanation: string }>> };
  const q = data.quizzes.find((x) => x.term === slug);
  if (!q) return null;
  const tr = code === "en" ? {} : data.translations[code] ?? {};
  return { ...q, items: ownItems(q.items, (i) => (tr[i.id] ? { ...i, ...tr[i.id] } : null), code) };
}

/** The books read lesson by lesson on the levels after the first reading (2, 3, …), in order. */
export function getTracks(): Commentary[] {
  return getCommentaries().filter((c) => c.track).sort((a, b) => (a.track ?? "").localeCompare(b.track ?? "", "en", { numeric: true }));
}

/** A lesson's test in one language (see ownItems). */
export function getLessonQuiz(book: Commentary, lessonId: string, code = "en") {
  const q = book.lessons.find((l) => l.id === lessonId)?.quiz;
  if (!q) return null;
  const tr = book.quizTranslations[code] ?? {};
  return { ...q, items: ownItems(q.items, (i) => (tr[i.id] ? { ...i, ...tr[i.id] } : null), code) };
}

/**
 * A lesson's explanation in one language: the translated paragraphs, examples and terms where they exist, else the
 * English (`lang` says which, so the page can mark the English and the word pop-ups follow it).
 */
export function getLessonExplain(book: Commentary, lessonId: string, code = "en") {
  const l = book.lessons.find((x) => x.id === lessonId);
  const e = l?.explain;
  if (!e) return null;
  const t = code === "en" ? undefined : l.explainTranslations?.[code];
  return {
    lang: t?.body ? code : "en",
    body: t?.body ?? e.body,
    examples: e.examples.map((x, i) => ({ ...x, en: t?.examples?.[i] ?? x.en })),
    diagram: e.diagram,
    terms: e.terms.map((x, i) => ({ ...x, en: t?.terms?.[i] ?? x.en })),
  };
}

/** The commentaries (sharḥ) on the Īsāghūjī, with their translations. */
export function getCommentaries(): Commentary[] {
  return commentaryData as unknown as Commentary[];
}

/**
 * A concept of the glossary in another language: its texts laid over the English, the Arabic and the references kept. The
 * parts a translation does not have yet (the signs, the kinds, the comparisons, the parsing) are left out rather than
 * shown in English among the page's own language; what comes from the books is there in every language they are in.
 */
function conceptIn(c: BackgroundConcept, t?: Partial<BackgroundConcept>): BackgroundConcept {
  if (!t) return c;
  return {
    ...c,
    ...t,
    title: t.title,
    slug: c.slug,
    arabic: c.arabic,
    category: c.category,
    related: c.related,
    term: c.term,
    books: c.books,
    passages: c.passages,
    lessons: c.lessons,
    quiz: c.quiz,
    facts: t.facts,
    recognise: t.recognise ?? [],
    kinds: t.kinds ? c.kinds.map((x, i) => ({ ...x, ...t.kinds![i], arabic: x.arabic, example: x.example })) : [],
    compare: t.compare ? c.compare.map((x, i) => ({ ...x, text: t.compare![i]?.text ?? x.text })) : [],
    // An example added after the translation was made has no text in it yet: left out until it has.
    examples: c.examples.flatMap((x, i) => {
      const own = t.examples?.[i];
      return own ? [{ ...x, text: own.text, source: own.source ?? (own.irab ? x.source : undefined), irab: own.irab && x.irab ? x.irab.map((w, j) => ({ word: w.word, role: own.irab![j]?.role ?? w.role })) : undefined }] : [];
    }),
  };
}

/** The background section in a language: people and articles, translated where available. */
export function getBackground(code = "en"): { people: BackgroundPerson[]; articles: BackgroundArticle[]; concepts: BackgroundConcept[] } {
  const data = backgroundData as unknown as Background;
  const t = code === "en" ? undefined : data.translations[code];
  return {
    people: data.people.map((p) => ({ ...p, ...(t?.people[p.slug] ?? {}), slug: p.slug, roles: p.roles, sources: p.sources, works: p.works.map((w, i) => ({ ...w, ...((t?.people[p.slug]?.works as typeof p.works | undefined)?.[i] ?? {}), kind: w.kind, on: w.on })) })),
    articles: data.articles.map((a) => ({ ...a, ...(t?.articles[a.slug] ?? {}), slug: a.slug, order: a.order, people: a.people, sources: a.sources })),
    concepts: (data.concepts ?? []).map((c) => (code === "en" ? c : conceptIn(c, t?.concepts?.[c.slug]))),
  };
}

/** Whether a scholar page or an article of the knowledge base has been translated into this language (English always has). */
export function hasBackgroundTranslation(code: string, kind: "people" | "articles" | "concepts", slug: string): boolean {
  if (code === "en") return true;
  const t = (backgroundData as unknown as Background).translations[code];
  return !!t?.[kind]?.[slug];
}

/** Every known work on the Īsāghūjī: commentaries, glosses, versifications, translations, editions. */
export function getCatalogue(book = "mabadi"): CatalogueEntry[] {
  return (catalogueData as unknown as Record<string, CatalogueEntry[]>)[book] ?? [];
}

/** The news of the knowledge base, newest first. */
export function getNews(): NewsItem[] {
  return newsData as NewsItem[];
}

/** The primer courses (al-Jurjānī's Ṣughrā and Kubrā, …), by madrasa and reading order. */
export function getPrimers(): Primer[] {
  return primerData as unknown as Primer[];
}

let primerTranslations: Record<string, Record<string, PrimerTranslation>> | undefined;
/** The translations of the books' lessons, by language and book: parsed once, on first use. */
const primerI18n = () => (primerTranslations ??= JSON.parse(primerI18nText) as Record<string, Record<string, PrimerTranslation>>);

/**
 * A primer course in a language: our own texts (title, summary, part titles, lesson titles, explanations, the meanings
 * of terms and examples, the translations of the quoted passages, the tests) from i18n/<code>/primers/<id>.json laid
 * over the English; whatever is not translated stays in English. The originals, the Arabic and the answers stay as they are.
 */
export function primerIn(p: Primer, code = "en"): Primer {
  const t = primerI18n()[code]?.[p.id];
  if (!t) return p;
  return {
    ...p,
    title: t.title ?? p.title,
    summary: t.summary ?? p.summary,
    parts: p.parts.map((part) => ({
      ...part,
      title: t.parts[part.id] ?? part.title,
      lessons: part.lessons.map((l) => {
        const tl = t.lessons[String(l.n)];
        if (!tl) return l;
        return {
          ...l,
          title: tl.title ?? l.title,
          body: tl.body ?? l.body,
          terms: l.terms.map((x, i) => ({ ...x, en: tl.terms?.[i] ?? x.en })),
          examples: l.examples.map((x, i) => ({ ...x, en: tl.examples?.[i] ?? x.en })),
          text: l.text.map((x, i) => (tl.text?.[i] ? { ...x, en: tl.text[i], lang: code } : x)),
          tasks: l.tasks.map((x, i) => (tl.tasks?.[i] ? { ...x, ...tl.tasks[i] } : x)),
          diagram: l.diagram && tl.diagram ? figureIn(l.diagram, tl.diagram) : l.diagram,
          quiz: ownItems(l.quiz, (q, i) => (tl.quiz?.[i] ? { ...q, ...tl.quiz[i] } : null), code),
        };
      }),
    })),
    soon: p.soon.map((s) => ({ ...s, title: t.parts[s.id] ?? s.title })),
  };
}

/**
 * Whether a primer, or one of its lessons, has our own translation in a language (i18n/<code>/primers/<id>.json):
 * the book once its title and summary are translated, a lesson once its entry is there. English always. A page whose
 * text is still the English one counts as English for search engines (apps/web/src/lib/translated.ts).
 */
export function hasPrimerTranslation(code: string, id: string, n?: number): boolean {
  if (code === "en") return true;
  const t = primerI18n()[code]?.[id];
  if (!t) return false;
  return n === undefined ? !!t.summary : !!t.lessons?.[String(n)]?.body;
}

/** The languages a primer's passages are translated into (i18n/<code>/primers/<id>.json `text`), offered beside the page's own. */
export const TEXT_LANGUAGES = ["en", "id", "tr", "ur", "fa", "ar"] as const;

/**
 * The translations of one lesson's passages in the other languages of the texts: per language code, the translation of
 * each passage in order (a language whose file has no `text` for the lesson is left out).
 */
export function primerTextVariants(id: string, n: number): Record<string, string[]> {
  const out: Record<string, string[]> = {};
  for (const code of TEXT_LANGUAGES) {
    const t = primerI18n()[code]?.[id];
    const text = t?.lessons[String(n)]?.text;
    if (text?.length) out[code] = text;
  }
  return out;
}

/** A lesson's own diagram in a language: its caption, and its English labels replaced where the translation gives them. */
function figureIn(d: LessonDiagram, t: { caption?: string; labels: Record<string, string> }): LessonDiagram {
  const L = (s: string) => t.labels[s] ?? s;
  const tree = (n: FigureTree): FigureTree => ({ ...n, label: L(n.label), children: n.children?.map(tree) });
  return {
    ...d,
    caption: t.caption ?? (d.caption ? L(d.caption) : d.caption),
    focus: d.focus ? L(d.focus) : d.focus,
    tree: d.tree ? tree(d.tree) : d.tree,
    grid: d.grid ? { ...d.grid, caption: d.grid.caption ? t.caption ?? L(d.grid.caption) : d.grid.caption, head: d.grid.head.map(L), rows: d.grid.rows.map((r) => r.map(L)) } : d.grid,
  };
}

/** Languages that write the scholars' names as the English does (al-Fārābī, Ibn Sīnā): the library keeps its byline. */
const SOURCE_SPELLING = new Set(["nl", "fr", "id"]);

/**
 * The library: the works on logic beside the six handbooks, by century, in a language: the summary (and the title,
 * where the English has words of its own) from i18n/<code>/background/library.json, the author, in the languages
 * with names of their own (Turkish forms, Cyrillic, Arabic script), by the name their scholar page has in that
 * language. Untranslated books stay in English.
 */
export function getLibrary(code = "en"): LibraryBook[] {
  const books = libraryData as unknown as LibraryBook[];
  if (code === "en") return books;
  const t = (libraryI18n as unknown as Record<string, Record<string, { title?: string; fullTitle?: string; summary: string }>>)[code] ?? {};
  const people = (backgroundData as unknown as Background).translations[code]?.people ?? {};
  return books.map((b) => {
    const tb = t[b.id];
    if (!tb) return b;
    const known = b.authorSlug && !SOURCE_SPELLING.has(code) ? (people[b.authorSlug] as { known?: string; name?: string } | undefined) : undefined;
    const author = known ? (known.known ?? known.name ?? b.author).split(/\s*[;؛(,،]/)[0].trim() : b.author;
    return { ...b, title: tb.title ?? b.title, fullTitle: tb.fullTitle ?? b.fullTitle, summary: tb.summary, author };
  });
}

/** Whether a book of the library has been translated into this language (English always has). */
export function hasLibraryTranslation(code: string, id: string): boolean {
  if (code === "en") return true;
  return !!(libraryI18n as unknown as Record<string, Record<string, unknown>>)[code]?.[id];
}

/** The madrasa paths of the study portal: which books are read on which level (curriculum.json). */
export function getCurriculum(): Curriculum {
  return curriculumData as unknown as Curriculum;
}

/**
 * The review of a lesson (its score key, e.g. kati-5) or a text (text:<book>): reviewed by whom and when, or a draft.
 * Terms carry their own review (Term.review).
 */
export function getReview(key: string): ReviewState {
  const all = reviewData as unknown as Reviews;
  const r = all.reviewed.find((x) => x.key === key);
  return r ? { status: "reviewed", by: all.reviewers.find((p) => p.id === r.by)?.name ?? r.by, date: r.date } : { status: "draft" };
}

/** The ṭabaqāt works on the site whole, entry by entry (tabaqat/<id>.json): Ibn al-Anbārī's Nuzhat al-alibbāʾ and al-Suyūṭī's Bughyat al-wuʿāt. */
export function getTabaqat(): TabaqatBook[] {
  return tabaqatData as unknown as TabaqatBook[];
}

/** The entries of the ṭabaqāt works on a scholar (by his page's slug), each with its book. */
export function tabaqatEntriesOf(slug: string): { book: TabaqatBook; entry: TabaqatEntry }[] {
  return getTabaqat().flatMap((book) => book.entries.filter((e) => e.person === slug).map((entry) => ({ book, entry })));
}

/**
 * The ṭabaqāt in the other languages (i18n/<code>/tabaqat/<book>.json, bundle generated/tabaqat-i18n.json;
 * docs/tabaqat-pipeline.md, "Translating the ṭabaqāt"). The books' own language is Arabic: an Arabic page shows the
 * print's Arabic alone, so every part counts as there in Arabic, and only our introduction and the cities are translated
 * into it. Elsewhere a part counts once its translation exists; until then it is shown in English.
 */
/** A paragraph in a language: `en` holds the text shown under the Arabic, `lang` its language when it is a translation. */
export type TabaqatParagraphIn = TabaqatParagraph & { lang?: string };
/** An entry in a language: `lang` is set when its paragraphs are translated, `notesLang` when its notes are. */
export type TabaqatEntryIn = Omit<TabaqatEntry, "paragraphs"> & { paragraphs: TabaqatParagraphIn[]; lang?: string; notesLang?: string };
/** A part after the entries in a language: `lang` as an entry's, `notesLang` when its notes are translated. */
export type TabaqatAppendixIn = TabaqatBook["appendix"][number] & { paragraphs: TabaqatParagraphIn[]; lang?: string; notesLang?: string };
export type TabaqatBookIn = Omit<TabaqatBook, "entries" | "appendix" | "preface" | "closing"> & {
  entries: TabaqatEntryIn[];
  appendix: TabaqatAppendixIn[];
  preface: TabaqatParagraphIn[];
  closing: TabaqatParagraphIn[];
  /** The language of the introduction shown ("en" until it is translated). */
  introLang: string;
  /** The language of the notes on the preface's and the closing's readings, where translated (else English). */
  prefaceNotesLang?: string;
  closingNotesLang?: string;
};

let tabaqatI18n: Record<string, Record<string, TabaqatTranslation>> | undefined;
/** A book's translation into one language, as delivered so far (undefined: none). */
export function getTabaqatTranslation(code: string, book: string): TabaqatTranslation | undefined {
  tabaqatI18n ??= JSON.parse(tabaqatI18nText) as Record<string, Record<string, TabaqatTranslation>>;
  return tabaqatI18n[code]?.[book];
}
/** Whether an entry is there in a language: always in English and Arabic, elsewhere once it is translated. */
export function hasTabaqatEntry(code: string, book: string, id: string): boolean {
  return code === "en" || code === TABAQAT_ORIGINAL || !!getTabaqatTranslation(code, book)?.entries[id];
}
/** Whether a part after the entries is there in a language (as hasTabaqatEntry). */
export function hasTabaqatAppendix(code: string, book: string, id: string): boolean {
  return code === "en" || code === TABAQAT_ORIGINAL || !!getTabaqatTranslation(code, book)?.appendix[id];
}
/** Whether a book's own page is in a language: our introduction, and (except in Arabic) the preface and closing it has. */
export function hasTabaqatBookTexts(code: string, b: TabaqatBook): boolean {
  if (code === "en") return true;
  const t = getTabaqatTranslation(code, b.id);
  if (!t?.introduction) return false;
  return code === TABAQAT_ORIGINAL || ((b.preface.length === 0 || !!t.preface) && (b.closing.length === 0 || !!t.closing));
}
/** The ids of the entries translated into a language. */
export function tabaqatTranslatedIds(code: string, book: string): Set<string> {
  return new Set(Object.keys(getTabaqatTranslation(code, book)?.entries ?? {}));
}

const inCache = new WeakMap<TabaqatBook, Map<string, TabaqatBookIn>>();
/**
 * A ṭabaqāt book in a language, laid over the English as primerIn does: each translated paragraph's `en` holds the
 * translation and `lang` its language; a translated entry also its name (where the language has its own forms), its
 * city and its notes; the cities of the other entries from the book's `places`; the introduction, preface, closing and
 * parts after the entries (and the notes on their readings) where translated. Everything else stays as it is: the
 * Arabic, the pages, the ids, the numbers.
 */
export function tabaqatIn(b: TabaqatBook, code = "en"): TabaqatBookIn {
  let byCode = inCache.get(b);
  if (!byCode) inCache.set(b, (byCode = new Map()));
  const cached = byCode.get(code);
  if (cached) return cached;
  const t = code === "en" ? undefined : getTabaqatTranslation(code, b.id);
  const pars = (ps: TabaqatParagraph[], tr?: string[]): TabaqatParagraphIn[] => (tr ? ps.map((p, i) => ({ ...p, en: tr[i], lang: code })) : ps);
  const places = t?.places ?? {};
  const out: TabaqatBookIn = {
    ...b,
    introduction: t?.introduction ?? b.introduction,
    introLang: t?.introduction ? code : "en",
    preface: pars(b.preface, t?.preface),
    closing: pars(b.closing, t?.closing),
    // The notes on the readings, where translated (else the English stays).
    ...(t?.prefaceNotes ? { prefaceNotes: t.prefaceNotes, prefaceNotesLang: code } : {}),
    ...(t?.closingNotes ? { closingNotes: t.closingNotes, closingNotesLang: code } : {}),
    appendix: b.appendix.map((a) => {
      const ta = t?.appendix[a.id];
      return ta ? { ...a, en: ta.title, notes: ta.notes ?? a.notes, paragraphs: pars(a.paragraphs, ta.paragraphs), lang: code, ...(ta.notes ? { notesLang: code } : {}) } : a;
    }),
    entries: b.entries.map((e) => {
      const te = t?.entries[e.id];
      const place = te?.place ?? (e.place ? places[e.place] ?? e.place : undefined);
      if (!te) return place === e.place ? e : { ...e, place };
      return { ...e, name: te.name ?? e.name, place, notes: te.notes ?? e.notes, paragraphs: pars(e.paragraphs, te.paragraphs), lang: code, ...(te.notes ? { notesLang: code } : {}) };
    }),
  };
  byCode.set(code, out);
  return out;
}

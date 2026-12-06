// Checks one language's translations without writing anything (so it can run while others work):
//   node --experimental-strip-types scripts/check-locale.ts <code>
// the interface (apps/web/src/i18n/<code>.json against en.json: keys, {placeholders}), the terms and their tests, the
// encyclopedia, the library, and the lessons of the books (i18n/<code>/primers). Prints what is missing or wrong, and
// how far the language is; exits 1 on an error (missing translations are counted, not errors).
// The ṭabaqāt (i18n/<code>/tabaqat/<book>.json) as well: ids and paragraph counts as the build checks them, and what a
// translator fixes before delivering (a paragraph still in English, Latin letters with marks the language does not
// write). With --tabaqat it lists every entry still in English (docs/tabaqat-pipeline.md, "Translating the ṭabaqāt").
import { existsSync, readFileSync } from "node:fs";
import { loadBackground, loadCatalogue, loadExercises, loadLibrary, loadLibraryTranslations, loadLocale, loadMatn, loadPrimerTranslations, loadPrimers, loadQuizTranslations, loadQuizzes, loadTerms } from "../src/load.ts";
import { loadTabaqat, loadTabaqatTranslations } from "../src/load.ts";
import { TABAQAT_ORIGINAL } from "../src/schema.ts";
import { KEEP } from "../../../apps/web/src/lib/plain-latin.ts";

const code = process.argv[2];
if (!code) { console.error("usage: check-locale.ts <code>"); process.exit(2); }
const errors: string[] = [];
const todo: string[] = [];

// Interface
const uiPath = new URL(`../../../apps/web/src/i18n/${code}.json`, import.meta.url);
const en = JSON.parse(readFileSync(new URL("../../../apps/web/src/i18n/en.json", import.meta.url), "utf8"));
if (!existsSync(uiPath)) todo.push(`interface: apps/web/src/i18n/${code}.json missing`);
else {
  let ui: unknown;
  try { ui = JSON.parse(readFileSync(uiPath, "utf8")); } catch (e) { errors.push(`interface: ${(e as Error).message}`); }
  const holes = (s: string) => [...s.matchAll(/\{(\w+)\}/g)].map((m) => m[1]).sort().join(",");
  let missing = 0;
  const walk = (a: any, b: any, path: string) => {
    if (typeof a === "string") {
      if (typeof b !== "string") { missing++; if (missing <= 15) todo.push(`interface: ${path} missing`); return; }
      if (holes(a) !== holes(b)) errors.push(`interface: ${path} has {${holes(b)}}, English has {${holes(a)}}`);
      return;
    }
    if (Array.isArray(a)) {
      if (!Array.isArray(b)) { missing++; if (missing <= 15) todo.push(`interface: ${path} missing`); return; }
      if (a.length !== b.length) errors.push(`interface: ${path} has ${b.length} items, English has ${a.length}`);
      a.forEach((x, i) => walk(x, b[i], `${path}[${i}]`));
      return;
    }
    if (a && typeof a === "object") {
      if (!b || typeof b !== "object") { missing++; if (missing <= 15) todo.push(`interface: ${path} missing`); return; }
      for (const k of Object.keys(a)) walk(a[k], b[k], path ? `${path}.${k}` : k);
      for (const k of Object.keys(b)) if (!(k in a)) errors.push(`interface: ${path ? `${path}.` : ""}${k} is not in en.json`);
    }
  };
  if (ui) walk(en, ui, "");
  if (missing > 15) todo.push(`interface: … ${missing} keys missing in all`);
}

// Terms, tests, encyclopedia, library, books
const { terms } = loadTerms();
const { matn } = loadMatn(terms);
const { sets } = loadExercises(terms);
const { problems } = loadLocale(code, terms, matn, sets);
todo.push(...problems.filter((p) => p.endsWith("missing")));
errors.push(...problems.filter((p) => !p.endsWith("missing")));
const { quizzes } = loadQuizzes(terms);
const q = loadQuizTranslations(code, quizzes);
errors.push(...q.errors);
if (q.missing) todo.push(`tests: ${q.missing} questions not translated`);
const { background, errors: bgErrors, notes: bgNotes } = loadBackground([code] as never);
errors.push(...bgErrors.filter((e) => e.includes(`/${code}/`) || e.startsWith(`${code}/`) || e.includes(` ${code} `)));
todo.push(...bgNotes.filter((n) => n.includes(code)));
const { library } = loadLibrary(new Set(background.people.map((p) => p.slug)), ["kafiya", "shafiya", "izzi", "alfiyya", "ajurrumiyya", "qatr"]);
const lib = loadLibraryTranslations(library, [code] as never);
errors.push(...lib.errors);
const { primers } = loadPrimers();
const pt = loadPrimerTranslations(primers);
errors.push(...pt.errors.filter((e) => e.startsWith(`i18n/${code}/`)));
todo.push(...pt.notes.filter((n) => n.startsWith(`i18n/${code}/`)));
const ownLessons = primers.map((p) => {
  const t = pt.translations[code]?.[p.id];
  const all = p.parts.flatMap((x) => x.lessons).length;
  const done = t ? Object.values(t.lessons).filter((l) => (l as { body?: unknown }).body).length : 0;
  return `${p.id} ${done}/${all}`;
});
void loadCatalogue;

// The ṭabaqāt: counts and ids, then each translated text against its English.
const { books: tabaqatBooks } = loadTabaqat(new Set(background.people.map((p) => p.slug)), new Set(library.map((b) => b.id)));
const tt = loadTabaqatTranslations(tabaqatBooks, [code]);
errors.push(...tt.errors);
const tabaqatDone: string[] = [];
{
  // English function words that are no words of the other languages ("of", "is", "was", "in", "had" are Dutch too).
  const ENGLISH = new Set("the and his he him with from who which that this were said they their been would there when after upon into".split(" "));
  const english = (s: string) => {
    const words = s.toLowerCase().match(/\p{L}+/gu) ?? [];
    const hits = words.filter((w) => ENGLISH.has(w)).length;
    return hits >= 3 && hits / words.length >= 0.08;
  };
  // Latin letters with marks the language does not write (lib/plain-latin.ts, KEEP; French also writes â î û in the
  // transliteration), and ʿayn and hamza signs, which are written as an apostrophe.
  const keep = KEEP[code] ?? "";
  const marks = (s: string) => [...new Set((s.match(/[À-ɏḀ-ỿ]|[A-Za-z][̀-ͯ]+|[ʻʼʾʿ]/g) ?? []).filter((m) => !keep.includes(m) && ("ʻʼʾʿ".includes(m) || m.normalize("NFD").length > 1)))];
  const check = (where: string, mine: string, en: string) => {
    if (mine === en) errors.push(`${where}: still the English`);
    else if (english(mine)) errors.push(`${where}: looks English (“${mine.slice(0, 60)}…”)`);
    const m = marks(mine);
    if (m.length) errors.push(`${where}: Latin letters with marks ${m.join(" ")} (write them plain, as the GLOSSARY.md says)`);
  };
  for (const b of tabaqatBooks) {
    const t = tt.translations[code]?.[b.id];
    const name = `i18n/${code}/tabaqat/${b.id}.json`;
    const texts = (where: string, mine: string[] | undefined, en: { en: string }[] | string[]) => mine?.forEach((x, i) => { const e = en[i]; if (e !== undefined) check(`${name} ${where} paragraph ${i + 1}`, x, typeof e === "string" ? e : e.en); });
    // The notes on the readings of the preface, a part after the entries and the closing, line by line (counts reported above).
    const noteLines = (where: string, mine: string | undefined, en: string | undefined) => {
      if (!mine || !en) return;
      const [a, z] = [mine.split("\n"), en.split("\n")];
      if (a.length === z.length) a.forEach((x, i) => check(`${name} ${where} line ${i + 1}`, x, z[i]));
    };
    if (t) {
      texts("introduction", t.introduction, b.introduction);
      texts("preface", t.preface, b.preface);
      texts("closing", t.closing, b.closing);
      for (const [id, te] of Object.entries(t.entries)) {
        const e = b.entries.find((x) => x.id === id);
        if (!e || te.paragraphs.length !== e.paragraphs.length) continue; // reported above
        texts(`entry ${e.n} (${id})`, te.paragraphs, e.paragraphs);
        if (te.notes && e.notes) check(`${name} entry ${e.n} (${id}) notes`, te.notes, e.notes);
        for (const [k, v] of [["name", te.name], ["place", te.place]] as const) if (v) { const m = marks(v); if (m.length) errors.push(`${name} entry ${e.n} (${id}) ${k}: Latin letters with marks ${m.join(" ")}`); }
      }
      for (const [id, ta] of Object.entries(t.appendix)) {
        const a = b.appendix.find((x) => x.id === id);
        if (a && ta.paragraphs.length === a.paragraphs.length) texts(`appendix ${id}`, ta.paragraphs, a.paragraphs);
        if (a) noteLines(`appendix ${id} notes`, ta.notes, a.notes);
      }
      noteLines("prefaceNotes", t.prefaceNotes, b.prefaceNotes);
      noteLines("closingNotes", t.closingNotes, b.closingNotes);
      for (const [k, v] of Object.entries(t.places)) { const m = marks(v); if (m.length) errors.push(`${name} places "${k}": Latin letters with marks ${m.join(" ")}`); }
    }
    if (code === TABAQAT_ORIGINAL) { tabaqatDone.push(`${b.id}: the print's Arabic (not translated); introduction ${t?.introduction ? "done" : "in English"}`); continue; }
    const open = b.entries.filter((e) => !t?.entries[e.id]);
    const parts = [
      `${b.entries.length - open.length} of ${b.entries.length} entries`,
      ...(["introduction", "preface", "closing"] as const).filter((k) => b[k].length).map((k) => `${k} ${t?.[k] ? "done" : "open"}`),
      ...(b.appendix.length ? [`${b.appendix.filter((a) => t?.appendix[a.id]).length} of ${b.appendix.length} parts after the entries`] : []),
    ];
    tabaqatDone.push(`${b.id}: ${parts.join(", ")}`);
    if (open.length) todo.push(`ṭabaqāt ${b.id}: ${open.length} entries not translated (--tabaqat lists them)`);
    if (process.argv.includes("--tabaqat")) {
      for (const e of open) console.log(`open  ${b.id} ${e.n} ${e.id} (${e.paragraphs.length} paragraph${e.paragraphs.length === 1 ? "" : "s"}, ${e.paragraphs.reduce((n, p) => n + p.en.split(/\s+/).length, 0)} words)`);
      for (const k of ["introduction", "preface", "closing"] as const) if (b[k].length && !t?.[k]) console.log(`open  ${b.id} ${k} (${b[k].length} paragraphs)`);
      for (const a of b.appendix) if (!t?.appendix[a.id]) console.log(`open  ${b.id} appendix ${a.id} (${a.paragraphs.length} paragraphs)`);
    }
  }
}

for (const e of errors) console.error(`ERROR ${e}`);
for (const t of todo.slice(0, 60)) console.log(`todo  ${t}`);
if (todo.length > 60) console.log(`todo  … ${todo.length - 60} more`);
console.log(`lessons explained in ${code}: ${ownLessons.join(", ")}`);
console.log(`ṭabaqāt in ${code}: ${tabaqatDone.join("; ")}`);
console.log(errors.length ? `${errors.length} error(s)` : "no errors");
process.exit(errors.length ? 1 : 0);

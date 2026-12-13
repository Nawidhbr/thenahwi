import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { pathToFileURL } from "node:url";
import { afterAll, describe, expect, it } from "vitest";
import { getTabaqat, getTabaqatTranslation, hasTabaqatEntry, tabaqatIn, type TabaqatBook } from "@nahwi/content";
import { loadTabaqatTranslations } from "../../../packages/content/src/load.ts";
import { englishOnlyFallback, localesFor, pageIn } from "../src/i18n";
import { entryHref, entryLocale } from "../src/lib/tabaqat";
import { isTranslated } from "../src/lib/translated";

// The ṭabaqāt in the other languages (i18n/<code>/tabaqat/<book>.json; docs/tabaqat-pipeline.md, "Translating the
// ṭabaqāt"): a file holds any part of its book, every part complete; what it does not hold stays in English; Arabic is
// the print's own language and is never translated.

const par = (page: string, en: string) => ({ ar: "قَالَ أَبُو الْأَسْوَدِ", page, en });
const book = {
  id: "demo",
  introduction: ["Our introduction."],
  preface: [par("2", "The preface.")],
  prefaceNotes: "p. 2: the print reads «ابو»; read أبو.\np. 2: a second place.",
  closing: [],
  appendix: [{ id: "kuna", title: "الْكُنَى", en: "The kunyas", paragraphs: [par("9", "A list."), par("9", "More of it.")], notes: "p. 9: the print reads «ابن»." }],
  entries: [
    { n: 1, id: "first", name: "First", heading: "الْأَوَّلُ", pages: "3", place: "Baghdad", paragraphs: [par("3", "One."), par("3", "Two.")] },
    { n: 2, id: "second", name: "Second", heading: "الثَّانِي", pages: "4", place: "Basra", paragraphs: [par("4", "Three.")] },
  ],
} as unknown as TabaqatBook;

const root = mkdtempSync(join(tmpdir(), "tabaqat-i18n-"));
afterAll(() => rmSync(root, { recursive: true, force: true }));
/** Write one language's file for the demo book and load it. */
const load = (code: string, data: unknown, file = "demo.json") => {
  mkdirSync(join(root, code, "tabaqat"), { recursive: true });
  writeFileSync(join(root, code, "tabaqat", file), JSON.stringify(data));
  return loadTabaqatTranslations([book], [code], pathToFileURL(`${root}/`));
};

describe("the translation files", () => {
  it("take part of a book and say how far it is", () => {
    const r = load("nl", { entries: { first: { paragraphs: ["Een.", "Twee."] } }, places: { Baghdad: "Bagdad" } });
    expect(r.errors).toEqual([]);
    expect(r.notes).toEqual(["ṭabaqāt demo nl: 1 of 2 entries translated"]);
    expect(r.translations.nl.demo.entries.first.paragraphs).toEqual(["Een.", "Twee."]);
  });
  it("report a paragraph count that is not the English one", () => {
    const r = load("fr", { preface: ["Un.", "Deux."], entries: { first: { paragraphs: ["Un."] } }, appendix: { kuna: { title: "Les kunyas", paragraphs: ["Une liste."] } } });
    expect(r.errors).toEqual([
      "i18n/fr/tabaqat/demo.json preface: 2 paragraphs, the English has 1",
      "i18n/fr/tabaqat/demo.json entry 1 (first): 1 paragraph, the English has 2",
      "i18n/fr/tabaqat/demo.json appendix kuna: 1 paragraph, the English has 2",
    ]);
  });
  it("report what is not part of the book: an entry, a part, a city, a book", () => {
    const r = load("tr", { entries: { third: { paragraphs: ["Üç."] } }, appendix: { lists: { title: "Listeler", paragraphs: ["Bir."] } }, places: { Cairo: "Kahire" } });
    expect(r.errors).toEqual([
      'i18n/tr/tabaqat/demo.json: no entry "third" in demo',
      'i18n/tr/tabaqat/demo.json: no part "lists" after the entries of demo',
      'i18n/tr/tabaqat/demo.json places: "Cairo" is not the place of any entry',
    ]);
    expect(load("id", {}, "other.json").errors[0]).toMatch(/no ṭabaqāt book "other"/);
  });
  it("take the notes on the readings line for line, and only where the book has them", () => {
    expect(load("fa", { prefaceNotes: "ص. ۲: یک.\nص. ۲: دو.", appendix: { kuna: { title: "کنیه‌ها", paragraphs: ["فهرست.", "بیشتر."], notes: "ص. ۹: یک." } } }).errors).toEqual([]);
    expect(load("fa", { prefaceNotes: "ص. ۲: یک.", closingNotes: "ص. ۳: یک.", appendix: { kuna: { title: "کنیه‌ها", paragraphs: ["فهرست.", "بیشتر."], notes: "ص. ۹: یک.\nص. ۹: دو." } } }).errors).toEqual([
      "i18n/fa/tabaqat/demo.json prefaceNotes: 1 line, the English has 2",
      "i18n/fa/tabaqat/demo.json closingNotes: the book has none",
      "i18n/fa/tabaqat/demo.json appendix kuna notes: 2 lines, the English has 1",
    ]);
  });
  it("refuse empty strings and unknown fields", () => {
    expect(load("ru", { entries: { second: { paragraphs: ["  "] } } }).errors[0]).toMatch(/entries\.second\.paragraphs\.0/);
    expect(load("ur", { entries: { second: { paragraphs: ["تین"], en: "x" } } }).errors[0]).toMatch(/entries\.second/);
  });
  it("translate nothing of the print into Arabic, only our introduction and the cities", () => {
    expect(load("ar", { introduction: ["مقدمتنا."], places: { Basra: "البصرة" } }).errors).toEqual([]);
    expect(load("ar", { entries: { second: { paragraphs: ["ثلاثة"] } } }).errors).toEqual([
      "i18n/ar/tabaqat/demo.json: the Arabic is the print's own text and is not translated (an Arabic file holds only introduction and places)",
    ]);
    expect(load("ar", { prefaceNotes: "ص ٢: واحد.\nص ٢: اثنان." }).errors).toEqual([
      "i18n/ar/tabaqat/demo.json: the Arabic is the print's own text and is not translated (an Arabic file holds only introduction and places)",
    ]);
  });
});

describe("a book in a language", () => {
  const nuzhat = getTabaqat().find((b) => b.id === "nuzhat")!;
  const bughya = getTabaqat().find((b) => b.id === "bughya")!;
  const nl = getTabaqatTranslation("nl", "nuzhat")!;
  const [id] = Object.keys(nl.entries);
  // The Nuzha is translated whole into Dutch (6 December), and the Bughya one language at a time since 13 December:
  // an untranslated entry is taken from the Bughya of a language that does not have it yet.
  const ul = ["nl", "ur", "fa", "tr", "id", "ru", "fr"].find((l) =>
    bughya.entries.some((e) => !getTabaqatTranslation(l, "bughya")?.entries[e.id]),
  );
  const untranslated = ul ? bughya.entries.find((e) => !getTabaqatTranslation(ul, "bughya")?.entries[e.id]) : undefined;

  it("shows a translated entry in the language, and the rest in English", () => {
    const b = tabaqatIn(nuzhat, "nl");
    const e = b.entries.find((x) => x.id === id)!;
    const en = nuzhat.entries.find((x) => x.id === id)!;
    expect(e.lang).toBe("nl");
    expect(e.paragraphs.map((p) => p.en)).toEqual(nl.entries[id].paragraphs);
    expect(e.paragraphs.every((p) => p.lang === "nl")).toBe(true);
    // The Arabic, its pages and the entry's number stay as they are.
    expect(e.paragraphs.map((p) => [p.ar, p.page])).toEqual(en.paragraphs.map((p) => [p.ar, p.page]));
    expect(e.n).toBe(en.n);
    if (ul && untranslated) {
      const rest = tabaqatIn(bughya, ul).entries.find((x) => x.id === untranslated.id)!;
      expect(rest.lang).toBeUndefined();
      expect(rest.paragraphs).toEqual(untranslated.paragraphs);
    }
    // The preface, where translated.
    if (nl.preface) expect(b.preface.map((p) => p.en)).toEqual(nl.preface);
  });
  it("gives every entry its city in the language, translated or not", () => {
    const b = tabaqatIn(nuzhat, "nl");
    for (const [en, mine] of Object.entries(nl.places)) {
      const e = nuzhat.entries.find((x) => x.place === en && !nl.entries[x.id]?.place);
      if (e) expect(b.entries.find((x) => x.id === e.id)!.place).toBe(mine);
    }
  });
  it("leaves English and an untranslated language alone", () => {
    expect(tabaqatIn(nuzhat, "en").entries.find((x) => x.id === id)!.paragraphs).toEqual(nuzhat.entries.find((x) => x.id === id)!.paragraphs);
    const fr = tabaqatIn(bughya, "fr");
    expect(fr.entries.every((e) => !e.lang || getTabaqatTranslation("fr", "bughya")?.entries[e.id])).toBe(true);
  });
  it("counts an entry as there in English and Arabic always, elsewhere once translated", () => {
    expect(hasTabaqatEntry("nl", "nuzhat", id)).toBe(true);
    if (!ul || !untranslated) return;
    expect(hasTabaqatEntry("en", "bughya", untranslated.id)).toBe(true);
    expect(hasTabaqatEntry("ar", "bughya", untranslated.id)).toBe(true);
    expect(hasTabaqatEntry(ul, "bughya", untranslated.id)).toBe(false);
  });
});

describe("the pages of an entry in the other languages", () => {
  const bughya = getTabaqat().find((b) => b.id === "bughya")!;
  const nuzhat = getTabaqat().find((b) => b.id === "nuzhat")!;
  const nl = getTabaqatTranslation("nl", "nuzhat")!;
  const [id] = Object.keys(nl.entries);
  // A language that does not have this Bughya entry yet (the Bughya is translated one language at a time).
  const ul = ["nl", "ur", "fa", "tr", "id", "ru", "fr"].find((l) =>
    bughya.entries.some((x) => !getTabaqatTranslation(l, "bughya")?.entries[x.id]),
  );
  const e = (ul && bughya.entries.find((x) => !getTabaqatTranslation(ul, "bughya")?.entries[x.id])) || bughya.entries[0];

  it("builds a Bughya entry in English, Arabic and the languages it is translated into, and links the others to English", () => {
    expect(entryLocale(bughya, "ar", e)).toBe("ar");
    expect(entryHref(bughya, e, "ar")).toBe(`/ar/tabaqat/bughya/${e.id}/`);
    const path = `/tabaqat/bughya/${e.id}/`;
    expect(pageIn(path, "ar")).toBe(true);
    if (ul) {
      expect(entryLocale(bughya, ul, e)).toBe("en");
      expect(entryHref(bughya, e, ul)).toBe(`/en/tabaqat/bughya/${e.id}/`);
      expect(pageIn(path, ul)).toBe(false);
    }
    // Dutch has the whole Bughya since 13 December: its entries are its own.
    if (getTabaqatTranslation("nl", "bughya")?.entries[bughya.entries[0].id]) {
      expect(entryLocale(bughya, "nl", bughya.entries[0])).toBe("nl");
      expect(pageIn(`/tabaqat/bughya/${bughya.entries[0].id}/`, "nl")).toBe(true);
    }
    expect(localesFor(path).every((l) => l === "en" || l === "ar" || !!getTabaqatTranslation(l, "bughya")?.entries[e.id])).toBe(true);
    expect(englishOnlyFallback(path)).toBe("/tabaqat/bughya/");
    // The Nuzha is built in every language, translated or not; its other pages are not entries.
    expect(entryLocale(nuzhat, "fr", nuzhat.entries[0])).toBe("fr");
    expect(pageIn("/tabaqat/nuzhat/abu-al-aswad/", "fr")).toBe(true);
    expect(pageIn("/tabaqat/bughya/section/3/", "nl")).toBe(true);
    expect(pageIn("/tools/tasrif/", "nl")).toBe(false);
  });
  it("count as the language's own once translated (and in Arabic always), else point at the English", () => {
    expect(isTranslated("nl", `/tabaqat/nuzhat/${id}/`)).toBe(true);
    expect(isTranslated("ar", `/tabaqat/nuzhat/${id}/`)).toBe(true);
    expect(isTranslated("ar", `/tabaqat/bughya/${e.id}/`)).toBe(true);
    expect(isTranslated("fr", `/tabaqat/nuzhat/${id}/`)).toBe(!!getTabaqatTranslation("fr", "nuzhat")?.entries[id]);
    if (ul) expect(isTranslated(ul, `/tabaqat/bughya/${e.id}/`)).toBe(false);
    // A book's page needs our introduction (and the preface and closing) in the language.
    expect(isTranslated("nl", "/tabaqat/nuzhat/")).toBe(!!nl.introduction && !!nl.preface);
    expect(isTranslated("nl", "/tabaqat/bughya/appendix/kuna/")).toBe(!!getTabaqatTranslation("nl", "bughya")?.appendix.kuna);
    expect(isTranslated("ar", "/tabaqat/bughya/appendix/kuna/")).toBe(true);
  });
});

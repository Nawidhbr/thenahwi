import { existsSync, readdirSync, readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { optionArabic } from "../src/lib/option-arabic";
import { plainLatin } from "../src/lib/plain-latin";

// The answers of a test whose Latin letters lose their marks on the page (lib/plain-latin.ts): fāʿil and faʿīl both read
// "fa'il", so such a question gives its answers in Arabic script too (`optionsArabic`, lib/option-arabic.ts). Read from
// the content files themselves, so a new book or translation is held to it as soon as it is there.
type Q = { id: string; options: string[]; optionsArabic?: string[] };
type Lesson = { n: number; quiz: Q[] };
const content = new URL("../../../packages/content/", import.meta.url);
const read = (path: string) => JSON.parse(readFileSync(new URL(path, content), "utf8"));
const books = readdirSync(new URL("primers/", content)).filter((f) => f.endsWith(".json"));
const lessonsOf = (f: string) => (read(`primers/${f}`).parts as { lessons: Lesson[] }[]).flatMap((p) => p.lessons);

/** What the reader sees of each answer, its Arabic included; capitals do not tell two answers apart. */
const shown = (q: { options: string[]; optionsArabic?: string[] }, code: string) =>
  q.options.map((o, i) => `${plainLatin(o, code).replace(/[‘’]/g, "'").toLowerCase().replace(/\s+/g, " ").trim()} ${optionArabic(q, i, code)}`.trim());
const twice = (q: { options: string[]; optionsArabic?: string[] }, code: string) => new Set(shown(q, code)).size < q.options.length;

describe("the answers of a test", () => {
  it("are told apart by their Arabic where they read the same in plain letters", () => {
    const options = ["fāʿil", "faʿīl"];
    const optionsArabic = ["فَاعِلٌ", "فَعِيلٌ"];
    expect(twice({ options }, "en")).toBe(true);
    expect(twice({ options, optionsArabic }, "en")).toBe(false);
    expect(shown({ options, optionsArabic }, "nl")).toEqual(["fa'il فَاعِلٌ", "fa'il فَعِيلٌ"]);
  });
  it("show no Arabic on an Arabic page, nor beside an answer that is in vocalised Arabic already", () => {
    const optionsArabic = ["فَاعِلٌ", ""];
    expect(optionArabic({ options: ["بالألف", "بالياء"], optionsArabic }, 0, "ar")).toBe("");
    expect(optionArabic({ options: ["فَاعِلٌ پر", "تاء کے بغیر"], optionsArabic }, 0, "ur")).toBe("");
    expect(optionArabic({ options: ["الف کے ساتھ", "یاء کے ساتھ"], optionsArabic }, 0, "ur")).toBe("فَاعِلٌ");
    expect(optionArabic({ options: ["with an alif", "with a yāʾ"], optionsArabic }, 1, "en")).toBe("");
  });
  it("in Arabic are as many as the options, vocalised and in Arabic script only", () => {
    const wrong = books.flatMap((f) => lessonsOf(f).flatMap((l) => l.quiz)).filter((q) => q.optionsArabic && (
      q.optionsArabic.length !== q.options.length || q.optionsArabic.some((a) => a !== "" && !/^(?=.*[\u064B-\u0652])[\u0621-\u0652 ]+$/.test(a))
    ));
    expect(wrong.map((q) => q.id)).toEqual([]);
  });
  for (const code of ["en", "nl", "fr", "id", "tr", "ru", "ur", "fa", "ar"]) {
    it(`never read the same twice in one question (${code})`, () => {
      const same: string[] = [];
      for (const f of books) {
        const file = `i18n/${code}/primers/${f}`;
        if (code !== "en" && !existsSync(new URL(file, content))) continue;
        const translated = code === "en" ? null : (read(file).lessons as Record<string, { quiz?: Q[] }>);
        for (const l of lessonsOf(f)) l.quiz.forEach((q, i) => {
          // As primerIn does: the translated question laid over the English, which keeps the Arabic.
          const own = translated ? translated[String(l.n)]?.quiz?.[i] : q;
          if (own && twice({ ...q, ...own }, code)) same.push(`${f} lesson ${l.n} question ${i + 1}: ${own.options.join(" | ")}`);
        });
      }
      expect(same).toEqual([]);
    });
  }
});

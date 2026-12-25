import { describe, expect, it } from "vitest";
import { LIVE_LOCALES } from "../src/i18n";
import { entryLocale, entryPageTitle, entrySearchTitle, tabaqatBooks } from "../src/lib/tabaqat";

// Every entry of the ṭabaqāt has a search title of its own (pages/[locale]/tabaqat/[book]/[id].astro): the same man in
// both books, or a name the print gives twice, must not give two pages one title (scripts/check-site.mjs fails a build
// with indexing on that has two English pages with one title; found on 25 December 2026 in four pairs).

const withBook = (name: string) => `${name} in Bughyat al-wu'at`;

describe("the title of a ṭabaqāt entry", () => {
  it("names the book when it fits, and a long name alone when no other entry has it", () => {
    expect(entryPageTitle(withBook, "Ibn Malik", false)).toBe("Ibn Malik in Bughyat al-wu'at");
    const long = "Abu 'Abd Allah Muhammad ibn al-'Abbas ibn Muhammad al-Yazidi";
    expect(entryPageTitle(withBook, long, false)).toBe(long);
  });

  it("keeps the book, cut at a word, when another entry has the same long name", () => {
    const long = "Abu 'Abd Allah Muhammad ibn al-'Abbas ibn Muhammad al-Yazidi";
    const title = entryPageTitle(withBook, long, true);
    expect(title.length).toBeLessThanOrEqual(65);
    expect(title).toMatch(/^Abu 'Abd Allah Muhammad .*… in Bughyat al-wu'at$/);
  });

  it("adds the entry's number for a name the print gives twice", () => {
    const a = entryPageTitle(withBook, "Abu Nasr Muhammad ibn Muhammad al-Ramishi al-Naysaburi", true, " (Entry 210)");
    const b = entryPageTitle(withBook, "Abu Nasr Muhammad ibn Muhammad al-Ramishi al-Naysaburi", true, " (Entry 211)");
    expect(a).not.toBe(b);
    expect(a.endsWith("(Entry 210) in Bughyat al-wu'at")).toBe(true);
    expect(a.length).toBeLessThanOrEqual(65);
  });

  it.each(LIVE_LOCALES)("%s: no two entries with a page share a title", (locale) => {
    const seen = new Map<string, string>();
    for (const book of tabaqatBooks(locale)) {
      for (const e of book.entries) {
        if (entryLocale(book, locale, e) !== locale) continue;
        const title = entrySearchTitle(book, e, locale);
        const where = `${book.id}/${e.id}`;
        expect(seen.get(title), `${where}: "${title}"`).toBeUndefined();
        seen.set(title, where);
      }
    }
  });
});

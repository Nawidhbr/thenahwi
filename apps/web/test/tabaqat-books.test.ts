import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { getBackground, getTabaqat, TabaqatBook } from "@nahwi/content";
import { LIVE_LOCALES, pageIn, t } from "../src/i18n";
import { AKHBAR_ID, BOOK_ORDER, BOOK_PHOTO, bookText, BUGHYA_ID, entryHref, entryLocale, NUZHAT_ID, tabaqatBooks, tabaqatEntriesFor } from "../src/lib/tabaqat";

// The three ṭabaqāt books on the site whole (docs/tabaqat-pipeline.md; al-Sīrāfī's Akhbār since 27 December 2026):
// shown in the order of their authors' dates, each with its own texts, photo and address, al-Sīrāfī's entries built
// as the Bughya's (English, Arabic and the languages they are translated into), and his missing p. 77 marked.

const root = new URL("../../../", import.meta.url);
const read = (path: string) => readFileSync(new URL(path, root), "utf8");

describe("the ṭabaqāt books", () => {
  it("stand in the order of their authors' dates, al-Sīrāfī first", () => {
    expect(BOOK_ORDER).toEqual([AKHBAR_ID, NUZHAT_ID, BUGHYA_ID]);
    expect(tabaqatBooks().map((b) => b.id)).toEqual(BOOK_ORDER);
    const years = tabaqatBooks().map((b) => Number(b.died.split("/")[0]));
    expect([...years].sort((a, b) => a - b)).toEqual(years);
    // Every book in tabaqat/ is shown.
    expect(getTabaqat().map((b) => b.id).sort()).toEqual([...BOOK_ORDER].sort());
  });

  it.each(LIVE_LOCALES)("%s: each book has texts of its own and a photo", (locale) => {
    const texts = tabaqatBooks().map((b) => bookText(locale, b));
    for (const key of ["title", "description", "lead", "summary", "introTitle", "entryTitle", "closing", "readBookLead"] as const) {
      expect(new Set(texts.map((x) => x[key])).size, key).toBe(texts.length);
      for (const x of texts) expect(x[key], key).toBeTruthy();
    }
    expect(t(locale).kb.tabaqat.overview.order.generation).toBeTruthy();
    expect(t(locale).kb.tabaqat.gap).toBeTruthy();
    for (const b of tabaqatBooks()) expect(BOOK_PHOTO[b.id]).toBeTruthy();
  });

  it("keeps every book's own address out of the redirect of the Nuzha's old addresses", () => {
    const vercel = JSON.parse(read("vercel.json")) as { redirects: { source: string; destination: string }[] };
    const rule = vercel.redirects.find((r) => r.destination === "/:locale/tabaqat/nuzhat/:id/")!;
    const look = rule.source.match(/\(\?!([^)]*)\)/)![1].split("|");
    for (const b of getTabaqat()) expect(look, b.id).toContain(`${b.id}/`);
  });
});

describe("al-Sīrāfī's Akhbār", () => {
  const book = getTabaqat().find((b) => b.id === AKHBAR_ID)!;

  it("is whole, ordered by generation, from Krenkow's print", () => {
    expect(book.entries.length).toBe(27);
    expect(book.order).toBe("generation");
    expect(book.edition.year).toBe("1936");
    expect(book.edition.offset).toBe(2);
    expect(book.preface.length).toBeGreaterThan(0);
    expect(book.closing.length).toBeGreaterThan(0);
    expect(book.entries[0].id).toBe("abu-al-aswad");
  });

  it("builds its entries in English and Arabic, and links the other languages to the English until translated", () => {
    const e = book.entries.find((x) => x.id === "khalil")!;
    expect(entryLocale(book, "en", e)).toBe("en");
    expect(entryLocale(book, "ar", e)).toBe("ar");
    for (const l of LIVE_LOCALES.filter((l) => l !== "en" && l !== "ar")) {
      expect(entryHref(book, e, l)).toBe(entryLocale(book, l, e) === l ? `/${l}/tabaqat/akhbar/khalil/` : "/en/tabaqat/akhbar/khalil/");
      expect(pageIn("/tabaqat/akhbar/khalil/", l)).toBe(entryLocale(book, l, e) === l);
    }
  });

  it("ties its entries to the scholars, whose pages list them first", () => {
    const slugs = new Set(getBackground("en").people.map((p) => p.slug));
    for (const e of book.entries) if (e.person) expect(slugs.has(e.person), e.id).toBe(true);
    expect(book.entries.filter((e) => e.person).length).toBeGreaterThanOrEqual(26);
    const sibawayh = tabaqatEntriesFor("sibawayh", "en");
    expect(sibawayh[0].book.id).toBe(AKHBAR_ID);
    expect(sibawayh.map((x) => x.book.id)).toEqual(BOOK_ORDER);
  });

  it("marks the page the scan does not show where it falls", () => {
    const mazini = book.entries.find((e) => e.id === "mazini")!;
    expect(mazini.gaps).toEqual([{ after: 6, page: "77" }]);
    expect(mazini.paragraphs[5].page).toBe("76");
    expect(mazini.paragraphs[6].page).toBe("78");
  });

  it("rejects a gap without a page of the print", () => {
    const bad = TabaqatBook.safeParse({ ...book, entries: [{ ...book.entries[0], gaps: [{ after: 1, page: "x" }] }] });
    expect(bad.success).toBe(false);
  });
});

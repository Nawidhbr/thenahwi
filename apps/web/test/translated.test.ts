import { describe, expect, it } from "vitest";
import { isTranslated } from "../src/lib/translated";
import { hasBackgroundTranslation, hasPrimerTranslation } from "@nahwi/content";

// Until a language's translation pass is done (docs/i18n.md), its knowledge-base pages fall back to English and
// point their canonical there; English and the study portal always count as their own.
describe("which pages count as translated", () => {
  it("no scholar, article or section before its translation exists", () => {
    // Follows the translation files, so it holds while the encyclopedia is being translated language by language.
    for (const code of ["nl", "ar", "ur", "fa", "tr", "id", "ru", "fr"]) {
      for (const slug of ["ibn-malik", "sibawayh", "zubaydi"]) {
        expect(isTranslated(code, `/scholars/${slug}/`), `${code} ${slug}`).toBe(hasBackgroundTranslation(code, "people", slug));
      }
    }
  });
  it("not the catalogues, the news or the updates, which are in English", () => {
    for (const path of ["/books/kafiya/catalogue/", "/news/", "/updates/"]) {
      expect(isTranslated("nl", path), path).toBe(false);
    }
  });
  it("a book of the study portal, and each lesson, once its own translation is there", () => {
    for (const code of ["nl", "ar", "ur", "fa", "tr", "id", "ru", "fr"]) {
      for (const [id, n] of [["kafiya", 1], ["kafiya", 20], ["jami", 3], ["alfiyya", 1], ["ajurrumiyya", 1]] as const) {
        expect(isTranslated(code, `/study/${id}/${n}/`), `${code} ${id} ${n}`).toBe(hasPrimerTranslation(code, id, n));
        expect(isTranslated(code, `/study/${id}/`), `${code} ${id}`).toBe(hasPrimerTranslation(code, id));
      }
      // The pages around the books are translated with the interface.
      for (const path of ["/study/", "/study/progress/", "/study/mabadi/"]) expect(isTranslated(code, path), `${code} ${path}`).toBe(true);
    }
    // As on 25 December 2026: al-Kafiya's first 19 lessons are translated, the next ones and Sharh Jami not yet.
    expect(isTranslated("nl", "/study/kafiya/1/")).toBe(true);
    expect(isTranslated("nl", "/study/kafiya/38/")).toBe(hasPrimerTranslation("nl", "kafiya", 38));
    expect(hasPrimerTranslation("en", "jami", 3)).toBe(true);
    expect(isTranslated("en", "/study/jami/3/")).toBe(true);
  });
  it("English and the study portal always", () => {
    expect(isTranslated("en", "/books/")).toBe(true);
    expect(isTranslated("en", "/scholars/ibn-ajurrum/")).toBe(true);
    expect(isTranslated("ru", "/study/")).toBe(true);
  });
});

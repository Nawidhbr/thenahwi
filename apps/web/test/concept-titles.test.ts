import { describe, expect, it } from "vitest";
import { LIVE_LOCALES, t } from "../src/i18n";
import { conceptTitle } from "../src/lib/concept";
import { getBackground } from "@nahwi/content";

// The search titles of the glossary (src/lib/concept.ts): what Search Console showed readers look for is the word of
// their own language ("broken plural") as well as the term, so both are in the title, and no two pages share one.
describe("the search titles of the glossary", () => {
  const titles = (locale: string) => getBackground(locale).concepts.map((c) => conceptTitle(c, t(locale).kb.glossary, locale));
  it("name the concept in English with its term", () => {
    const en = titles("en");
    expect(en.some((x) => /^Broken plural \(jamʿ .*\) in Arabic: meaning and examples$/.test(x))).toBe(true);
    expect(en.some((x) => x.startsWith("The "))).toBe(false);
  });
  for (const locale of LIVE_LOCALES) {
    it(`fit a search result and differ from page to page (${locale})`, () => {
      const all = titles(locale);
      expect(all.length).toBeGreaterThan(150);
      expect(all.filter((x) => x.length > 65)).toEqual([]);
      expect(new Set(all).size).toBe(all.length);
    });
  }
});

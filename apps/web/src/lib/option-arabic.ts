/** Arabic script with a vowel mark (not the shadda alone, which Urdu and Persian write in their own words too). */
const VOCALISED = /[\u0621-\u064A][\u0651]?[\u064B-\u0650\u0652]/;

/**
 * The Arabic shown after an answer of a test (a question's `optionsArabic`, packages/content/src/schema.ts), or "" for
 * none. It tells apart answers that read the same in plain Latin letters: fāʿil and faʿīl are both "fa'il" on the page
 * (lib/plain-latin.ts). None on Arabic pages, whose answers are in Arabic, nor after an answer that gives its vocalised
 * Arabic itself, as most of the Urdu and Persian ones do.
 */
export function optionArabic(q: { options: string[]; optionsArabic?: string[] }, i: number, locale: string): string {
  if (locale === "ar" || VOCALISED.test(q.options[i])) return "";
  return q.optionsArabic?.[i] ?? "";
}

import { getLocaleBundle, getReadyLocales, getTabaqat, hasTabaqatEntry } from "@nahwi/content";
import en from "./en.json";

/** The interface text of one language, with English filling any key the translation lacks. */
export type UI = typeof en;

const dictionaries = import.meta.glob<{ default: unknown }>("./*.json", { eager: true });
const byCode: Record<string, unknown> = {};
for (const [path, mod] of Object.entries(dictionaries)) byCode[path.replace(/^\.\/(.*)\.json$/, "$1")] = mod.default;

const merge = (base: any, over: any): any => {
  if (typeof base !== "object" || base === null) return typeof over === typeof base ? over : base;
  const out: any = Array.isArray(base) ? [...base] : { ...base };
  for (const k of Object.keys(base)) if (over && k in over) out[k] = merge(base[k], over[k]);
  return out;
};

const cache = new Map<string, UI>();
export function t(locale: string): UI {
  if (!cache.has(locale)) cache.set(locale, locale === "en" ? en : merge(en, byCode[locale] ?? {}));
  return cache.get(locale)!;
}

/**
 * Search titles and descriptions of the main pages (`seo` in a dictionary, by path), written for what people type
 * ("nahw" and "sarf" without the dots, "Arabic grammar", "course"). Only a language's own dictionary counts: an English
 * search title on a Dutch page would be worse than the page's own title. `descriptionNoAccount` replaces a description
 * that names a free account while accounts are off (ACCOUNTS in config/site.ts; components/Seo.astro).
 */
export function seoFor(locale: string, path: string): { title?: string; description?: string; descriptionNoAccount?: string } | undefined {
  return (byCode[locale] as any)?.seo?.[path];
}

/** Fill {placeholders}. */
export function fmt(s: string, vars: Record<string, string | number>): string {
  return s.replace(/\{(\w+)\}/g, (m, k) => (k in vars ? String(vars[k]) : m));
}

export const RTL = new Set(["ar", "ur", "fa"]);
export const dirOf = (locale: string) => (RTL.has(locale) ? "rtl" : "ltr");

/** Languages with pages: English, and each translation that is complete in content and interface. */
export const LIVE_LOCALES: string[] = ["en", ...getReadyLocales().filter((c) => c in byCode)];

export const localePaths = () => LIVE_LOCALES.map((locale) => ({ params: { locale } }));

export { getLocaleBundle };

/**
 * Pages that are not built in every language: the tools (English only), and the entries of a ṭabaqāt book built in
 * English only (`entryLanguages: "en"` in tabaqat/bughya.json, al-Suyūṭī's Bughyat al-wuʿāt), which have their page in
 * English, in Arabic (the print's own language) and in each language the entry is translated into (hasTabaqatEntry;
 * the same rule as `entryLocale` in lib/tabaqat.ts). Other languages link to their nearest page instead
 * (`englishOnlyFallback`).
 */
const TABAQAT_ENTRY = /^\/tabaqat\/([^/]+)\/([^/]+)\/$/;
const englishBooks = () => new Set(getTabaqat().filter((b) => b.entryLanguages === "en").map((b) => b.id));
let ENGLISH_BOOKS: Set<string> | undefined;
/** A path of an entry of a book built in English only, as [book, id]. */
const englishEntry = (path: string): [string, string] | undefined => {
  const m = path.match(TABAQAT_ENTRY);
  return m && (ENGLISH_BOOKS ??= englishBooks()).has(m[1]) ? [m[1], m[2]] : undefined;
};
/** Whether a page (its path within the locale, e.g. "/tabaqat/bughya/ibn-malik/") is built in a language. */
export const pageIn = (path: string, code: string): boolean => {
  if (code === "en") return true;
  if (path.startsWith("/tools/") || path === "/moderate/") return false;
  const entry = englishEntry(path);
  return !entry || hasTabaqatEntry(code, entry[0], entry[1]);
};
/** Pages built in English alone. */
export const ENGLISH_ONLY = (path: string) => !LIVE_LOCALES.some((l) => l !== "en" && pageIn(path, l));
/**
 * Where another language goes from a page it does not have: the nearest page the page names (`langFallback` in
 * BaseLayout: an entry of the Bughya gives its row on its section's page), else the book's page for one of its entries,
 * else home.
 */
export const englishOnlyFallback = (path: string, near?: string) => near ?? (englishEntry(path) ? `/tabaqat/${englishEntry(path)![0]}/` : "/");
/** The locales a page exists in. */
export const localesFor = (path: string) => LIVE_LOCALES.filter((l) => pageIn(path, l));

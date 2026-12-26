import { existsSync } from "node:fs";
import { expect, test } from "@playwright/test";
import { live } from "./flags";

// The Bughya (2,205 entries) is too long for one page: its page has the index of its sections and a search of all the
// entries (scripts/tabaqat-search.js, reading entries.json); each section has its own page; every entry keeps its own
// (docs/knowledge-base.md, "The ṭabaqāt").

test("the Bughya's search finds entries in every section, by name, Arabic and century", async ({ page }) => {
  await page.goto("/en/tabaqat/bughya/");
  await expect(page.locator(".tb-sections > li")).toHaveCount(30);
  await page.fill("[data-tb-q]", "ibn malik");
  const results = page.locator("[data-tb-results] li");
  await expect(results.first()).toBeVisible();
  await expect(page.locator("[data-tb-results]")).toContainText("Ibn Malik");
  await expect(page.locator("[data-tb-results] a[href='/en/tabaqat/bughya/ibn-malik/']")).toHaveCount(1);
  await expect(page.locator("[data-tb-results] mark.search-hl").first()).toBeVisible();
  await page.fill("[data-tb-q]", "مالك");
  await expect(page.locator("[data-tb-results] a[href='/en/tabaqat/bughya/ibn-malik/']")).toHaveCount(1);
  // A century alone lists who died in it, and is kept in the address.
  await page.fill("[data-tb-q]", "");
  await page.selectOption("[data-tb-century]", "c9");
  await expect(results.first()).toBeVisible();
  await expect(page).toHaveURL(/#century=c9$/);
  await page.click("[data-tb-clear]");
  await expect(page.locator("[data-tb-results]")).toBeHidden();
});

test("the old addresses of a Bughya section lead to its own page", async ({ page }) => {
  await page.goto("/en/tabaqat/bughya/#s3");
  await expect(page).toHaveURL(/\/en\/tabaqat\/bughya\/section\/3\/$/);
  await page.goto("/en/tabaqat/bughya/#section=s5");
  await expect(page).toHaveURL(/\/en\/tabaqat\/bughya\/section\/5\/$/);
  // The parts after the entries were folds on the book's page; each has its own page now.
  await page.goto("/en/tabaqat/bughya/#kuna");
  await expect(page).toHaveURL(/\/en\/tabaqat\/bughya\/appendix\/kuna\/$/);
  await expect(page.locator(".tb-par").first()).toBeVisible();
});

test("a section lists its entries with a filter, and an entry leads back to its row", async ({ page }) => {
  await page.goto("/en/tabaqat/bughya/section/1/");
  await expect(page.locator("h1")).toContainText("Bab al-Muhammadin");
  const rows = page.locator(".tb-rows > li");
  const all = await rows.count();
  expect(all).toBeGreaterThan(500);
  await page.fill("[data-kb-filter]", "harawi");
  await expect(page.locator(".tb-rows > li:not([hidden])").first()).toBeVisible();
  expect(await page.locator(".tb-rows > li:not([hidden])").count()).toBeLessThan(all);
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  expect(overflow, "page scrolls sideways").toBeLessThanOrEqual(1);
  await page.goto("/en/tabaqat/bughya/ibn-malik/");
  await page.click(".tb-entry-k a");
  await expect(page).toHaveURL(/\/en\/tabaqat\/bughya\/section\/1\/#e-ibn-malik$/);
  await expect(page.locator("#e-ibn-malik")).toBeVisible();
});

// The ṭabaqāt in the other languages (i18n/<code>/tabaqat/<book>.json; docs/tabaqat-pipeline.md, "Translating the
// ṭabaqāt"): a translated entry shows its translation under the Arabic, an untranslated one our English, and an Arabic
// page the print's Arabic alone (decisions 2026-12-06). The Nuzha is translated whole into the seven languages since
// 6 December; the fallback to our English for an untranslated entry is tested in test/tabaqat-i18n.test.ts.
test("a translated Nuzha entry shows Dutch on /nl/", async ({ page }) => {
  test.skip(!live("nl"), "Dutch is not live in this build");
  await page.goto("/nl/tabaqat/nuzhat/abu-al-aswad/");
  const nl = page.locator(".tb-par .tb-en");
  await expect(nl.first()).toContainText("Leider der Gelovigen");
  await expect(nl.first()).not.toHaveAttribute("lang", /.+/);
  await expect(page.locator(".tb-par .tb-en[lang='en']")).toHaveCount(0);
  await expect(page.locator(".tb-par .tb-ar").first()).toBeVisible();
  await expect(page.locator("link[rel='canonical']")).toHaveAttribute("href", /\/nl\/tabaqat\/nuzhat\/abu-al-aswad\/$/);
  await expect(page.locator("link[rel='alternate'][hreflang='nl']")).toHaveCount(1);
});

test("an Arabic entry shows the print alone and links to our English", async ({ page }) => {
  test.skip(!live("ar"), "Arabic is not live in this build");
  await page.goto("/ar/tabaqat/nuzhat/abu-al-aswad/");
  await expect(page.locator("h1")).toContainText("أَبُو الْأَسْوَدِ");
  await expect(page.locator(".tb-par .tb-ar").first()).toBeVisible();
  await expect(page.locator(".tb-par .tb-en")).toHaveCount(0);
  await expect(page.locator(".tb-entry-aside a[href='/en/tabaqat/nuzhat/abu-al-aswad/']")).toHaveCount(1);
  // The Bughya's entries are built in Arabic too; in Dutch only those translated, the others lead to the English.
  const res = await page.goto("/ar/tabaqat/bughya/ibn-malik/");
  expect(res?.status()).toBe(200);
  await expect(page.locator(".tb-par .tb-en")).toHaveCount(0);
});

// The language with no translation of this entry is found in the build, since the Bughya is translated one language
// at a time (a translated entry has its own page in that language).
const untranslated = ["nl", "ur", "fa", "tr", "id", "ru", "fr"].find(
  (l) => live(l) && !existsSync(new URL(`../apps/web/dist/${l}/tabaqat/bughya/ibn-malik/index.html`, import.meta.url)),
);

test("an untranslated Bughya entry leads other languages to the English, and its menu to their section", async ({ page }) => {
  test.skip(!untranslated, "every live language has the Bughya translated");
  const l = untranslated as string;
  await page.goto(`/${l}/tabaqat/bughya/section/1/`);
  await expect(page.locator("#e-ibn-malik a")).toHaveAttribute("href", "/en/tabaqat/bughya/ibn-malik/");
  await expect(page.locator("#e-ibn-malik a")).toHaveAttribute("hreflang", "en");
  await page.goto("/en/tabaqat/bughya/ibn-malik/");
  await expect(page.locator(`a[hreflang='${l}'][lang='${l}']`).first()).toHaveAttribute("href", `/${l}/tabaqat/bughya/section/1/#e-ibn-malik`);
  if (live("ar")) await expect(page.locator("a[hreflang='ar'][lang='ar']").first()).toHaveAttribute("href", "/ar/tabaqat/bughya/ibn-malik/");
});

test("a translated Bughya entry shows Dutch on /nl/ and its menu links to it", async ({ page }) => {
  test.skip(!live("nl") || !existsSync(new URL("../apps/web/dist/nl/tabaqat/bughya/ibn-malik/index.html", import.meta.url)), "the Dutch Bughya is not in this build");
  await page.goto("/nl/tabaqat/bughya/section/1/");
  await expect(page.locator("#e-ibn-malik a")).toHaveAttribute("href", "/nl/tabaqat/bughya/ibn-malik/");
  await page.goto("/nl/tabaqat/bughya/ibn-malik/");
  await expect(page.locator(".tb-par .tb-ar").first()).toBeVisible();
  await expect(page.locator(".tb-par .tb-en[lang='en']")).toHaveCount(0);
});

// Al-Sīrāfī's Akhbār (since 27 December 2026): the overview shows the three books, oldest first; its page lists all 27
// entries, and the page of the print that the scan does not show is marked in al-Māzinī's entry.
test("the overview opens on three books, al-Sirafi's first, and his entries carry their gap", async ({ page }) => {
  await page.goto("/en/tabaqat/");
  const rows = page.locator(".tb-books tbody tr");
  await expect(rows).toHaveCount(3);
  await expect(rows.first().locator("a.name")).toHaveAttribute("href", "/en/tabaqat/akhbar/");
  await page.goto("/en/tabaqat/akhbar/");
  await expect(page.locator("h1")).toHaveCount(1);
  await expect(page.locator(".tb-rows > li")).toHaveCount(27);
  await page.goto("/en/tabaqat/akhbar/mazini/");
  await expect(page.locator(".tb-gap")).toHaveCount(1);
  await expect(page.locator(".tb-gap a.tb-page")).toHaveAttribute("href", /\/page\/n78\//);
  await expect(page.locator(".tb-entry-aside a.link-card[href*='/tabaqat/nuzhat/']")).toHaveCount(1);
});

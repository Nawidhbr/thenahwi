import { expect, test } from "@playwright/test";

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

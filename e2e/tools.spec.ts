import { expect, test } from "@playwright/test";
import { SUPPORT, live } from "./flags";

// The reader's tools: the calendar setting, the site search, the contact form's fallback, right-to-left pages.

test("dates are Hijri first, and the setting turns them round", async ({ page }) => {
  await page.goto("/en/");
  const list = page.locator(".home-book-list");
  await expect(list).toContainText("646 AH (1249)");
  await page.locator(".settings-toggle").click();
  await page.locator("#cal-toggle").click();
  await expect(list).toContainText("1249 (646 AH)");
  await page.reload();
  await expect(list).toContainText("1249 (646 AH)");
});

test("the site search finds a term and marks the words", async ({ page }) => {
  await page.goto("/en/");
  await page.locator("#search-open").click();
  await page.locator("#search-input").fill("predicate");
  const first = page.locator("#search-results li").first();
  await expect(first).toBeVisible();
  await expect(page.locator("#search-results mark.search-hl").first()).toBeVisible();
});

test("the contact form checks its fields and, without a mail service, says it will open the mail program", async ({ page }) => {
  await page.goto("/en/contact/#topic=correction&page=/en/terms/fail/");
  const form = page.locator("[data-contact]");
  await expect(form.locator('[name="page"]')).toHaveValue("/en/terms/fail/");
  await form.locator("[data-send]").click();
  await expect(form.locator(".contact-status")).toBeVisible();
  await expect(form.locator('[name="name"]')).toBeFocused();

  await page.route("**/api/contact/", (r) => r.fulfill({ status: 503, body: "{}" }));
  await form.locator('[name="name"]').fill("Test");
  await form.locator('[name="email"]').fill("test@example.org");
  await form.locator('[name="message"]').fill("A test message from the end-to-end tests.");
  const mail = page.waitForEvent("request", { predicate: (r) => r.url().startsWith("mailto:"), timeout: 3000 }).catch(() => null);
  await form.locator("[data-send]").click();
  await expect(form.locator(".contact-status")).toContainText(/could not be sent/i);
  await mail;
});

test("Arabic pages run right to left", async ({ page }) => {
  test.skip(!live("ar"), "Arabic has no pages until its translation is done");
  await page.goto("/ar/");
  await expect(page.locator("html")).toHaveAttribute("dir", "rtl");
  await expect(page.locator("html")).toHaveAttribute("lang", "ar");
});

test("a translation in another language is copied as it is shown, with its own letters", async ({ page }) => {
  // The Turkish translation on an English page: its copy button is the page's interface, but the text it copies keeps
  // the Turkish letters (göre, not gore; Translation.astro, scripts/copy-text.js). The clipboard is caught in the page.
  await page.addInitScript(() => {
    localStorage.setItem("trlang", "tr");
    Object.defineProperty(navigator, "clipboard", { value: { writeText: async (s: string) => { (window as unknown as { copied: string }).copied = s; } } });
  });
  // The address of the first lesson's passage opens its part.
  await page.goto("/en/text/awamil/#l1");
  const copied = () => page.evaluate(() => (window as unknown as { copied?: string }).copied);
  const fold = page.locator("#l1 details.primer-tr").first();
  await fold.locator("summary").click();
  const turkish = fold.locator('.tr-v[data-tr-lang="tr"]');
  await expect(turkish).toBeVisible();
  const shown = ((await turkish.locator(".seg-en").textContent()) ?? "").trim();
  expect(shown).toMatch(/[ıüşöçğ]/);
  await turkish.getByRole("button").click();
  await expect.poll(copied).toBe(shown);
  await expect(turkish.getByRole("button")).toHaveText("Copied");
  // The English one, behind the setting, still copies its plain text (`data-copy`, without the word pop-ups).
  await page.evaluate(() => { delete document.documentElement.dataset.trlang; });
  const english = fold.locator('.tr-v[data-tr-lang="en"]');
  await expect(english).toBeVisible();
  await english.getByRole("button").click();
  await expect.poll(copied).toBe(await english.getByRole("button").getAttribute("data-copy"));
});

test("the support window opens by itself only now and then, and 'Not now' puts it off", async ({ page }) => {
  test.skip(!SUPPORT, "no donate link yet (config/site.ts SUPPORT)");
  // As if five pages had been read already: the next quiet page asks once the reader has read most of it.
  await page.addInitScript(() => { if (!sessionStorage.getItem("seeded")) { localStorage.setItem("nahwi-support", JSON.stringify({ n: 5, next: 0 })); sessionStorage.setItem("seeded", "1"); } });
  await page.goto("/en/scholars/");
  await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
  const dialog = page.locator("[data-support-dialog]");
  await expect(dialog).toHaveAttribute("open", "");
  await dialog.locator("[data-support-later]").click();
  await expect(dialog).not.toHaveAttribute("open", /.*/);
  const state = await page.evaluate(() => JSON.parse(localStorage.getItem("nahwi-support") || "{}"));
  expect(state.next).toBeGreaterThan(Date.now() + 50 * 86400000);
  // The next page does not ask again.
  await page.goto("/en/books/");
  await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
  await page.waitForTimeout(300);
  await expect(dialog).not.toHaveAttribute("open", /.*/);
});

test("on the website the Support button opens the gift window, with The Mantiqi's Stripe link", async ({ page }) => {
  test.skip(!SUPPORT, "no donate link (config/site.ts SUPPORT)");
  await page.goto("/en/scholars/");
  const button = page.locator(".nav-support");
  await expect(button).toBeVisible();
  await expect(button).toHaveAttribute("href", "https://buy.stripe.com/6oU8wOdkGg2g1rAe6x2VG00");
  await button.click();
  const dialog = page.locator("[data-support-dialog]");
  await expect(dialog).toHaveAttribute("open", "");
  await expect(dialog.locator(".kicker")).toHaveText("Support The Nahwi");
  await expect(dialog).toContainText("on The Mantiqi's page at Stripe");
  const give = dialog.locator("a.account-primary");
  await expect(give).toHaveAttribute("href", "https://buy.stripe.com/6oU8wOdkGg2g1rAe6x2VG00");
  await expect(give).toHaveAttribute("target", "_blank");
  // The privacy page says where a gift is paid.
  await page.goto("/en/privacy/");
  await expect(page.locator("article.legal")).toContainText("paid on The Mantiqi's own page at Stripe");
});

test("in the iPhone app the gift button is hidden and opens nothing", async ({ page }) => {
  test.skip(!SUPPORT, "no donate link (config/site.ts SUPPORT)");
  await page.addInitScript(() => localStorage.setItem("nahwi-support", JSON.stringify({ n: 50, next: 0 })));
  await page.goto("/en/?source=ios");
  await expect(page.locator("html")).toHaveAttribute("data-app", "ios");
  await page.goto("/en/scholars/");
  await expect(page.locator(".nav-support")).toHaveCount(1);
  await expect(page.locator(".nav-support")).toBeHidden();
  await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
  await page.waitForTimeout(1500);
  await expect(page.locator("[data-support-dialog][open]")).toHaveCount(0);
});

test("the support window never opens by itself on the prices page", async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem("nahwi-support", JSON.stringify({ n: 50, next: 0 })));
  await page.goto("/en/pricing/");
  await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
  await page.waitForTimeout(300);
  await expect(page.locator("[data-support-dialog][open]")).toHaveCount(0);
});

test("in the Android app no payment is offered: no gift button, no prices link, no support window", async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem("nahwi-support", JSON.stringify({ n: 50, next: 0 })));
  await page.goto("/en/?source=android");
  await expect(page.locator("html")).toHaveAttribute("data-app", "android");
  // Kept for the session: a later page without the parameter is still the app.
  await page.goto("/en/scholars/");
  await expect(page.locator("html")).toHaveAttribute("data-app", "android");
  // The button is on the page (the website's gift link is set), but hidden in the app.
  if (SUPPORT) await expect(page.locator(".nav-support")).toHaveCount(1);
  await expect(page.locator(".nav-support")).toBeHidden();
  await expect(page.locator('a[href="/en/pricing/"]').first()).toBeHidden();
  await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
  await page.waitForTimeout(1500);
  await expect(page.locator("[data-support-dialog][open]")).toHaveCount(0);
});

test("the footer offers the app on Google Play on the website, but not inside the apps", async ({ page }) => {
  await page.goto("/nl/");
  const play = page.locator(".site-footer .app-badge-play");
  await expect(play).toBeVisible();
  await expect(play).toHaveAttribute("href", "https://play.google.com/store/apps/details?id=com.thenahwi.app&hl=nl");
  await expect(play.locator("img")).toHaveAttribute("src", "/badges/google-play-nl.png");
  // No App Store link until the iPhone app is in the store: a plain "coming soon" button.
  await expect(page.locator(".site-footer a.app-badge-store")).toHaveCount(0);
  await expect(page.locator(".site-footer .app-badge-soon")).toBeVisible();
  await page.goto("/en/?source=android");
  await expect(page.locator("html")).toHaveAttribute("data-app", "android");
  await expect(page.locator(".site-footer .app-badges")).toBeHidden();
  const ios = await page.context().newPage();
  await ios.goto("/en/?source=ios");
  await expect(ios.locator("html")).toHaveAttribute("data-app", "ios");
  await expect(ios.locator(".site-footer .app-badges")).toBeHidden();
  await ios.close();
});

test("in the apps the terms leave out paying: no full access to buy, no Paddle, no refunds; the website keeps them", async ({ page }) => {
  const paid = ["full-access", "payment", "cancelling-and-refunds"];
  await page.goto("/en/terms-of-service/?source=android");
  await expect(page.locator("html")).toHaveAttribute("data-app", "android");
  const terms = page.locator(".legal");
  for (const id of paid) {
    await expect(page.locator(`#${id}`)).toBeHidden();
    await expect(page.locator(`#${id} + p`)).toBeHidden();
  }
  await expect(terms).not.toContainText("Paddle", { useInnerText: true });
  await expect(terms).not.toContainText("refund", { useInnerText: true });
  await expect(page.locator('.crumbs a[href="/en/pricing/"]')).toBeHidden();
  // The Android app sells nothing, so buying through Apple is left out there too.
  await expect(page.locator("#buying-in-the-iphone-app")).toBeHidden();
  await expect(page.locator("#buying-in-the-iphone-app + p")).toBeHidden();
  // What is free, and the rest of the terms, stay.
  await expect(page.locator("#free-access + p")).toContainText("three preview lessons", { useInnerText: true });
  await expect(page.locator("#questions-and-remarks")).toBeVisible();
  await expect(page.locator("#changes-and-availability")).toBeVisible();
  // The iPhone app leaves them out too (the same data-store-hide).
  const ios = await page.context().newPage();
  await ios.goto("/en/terms-of-service/?source=ios");
  await expect(ios.locator("html")).toHaveAttribute("data-app", "ios");
  for (const id of paid) await expect(ios.locator(`#${id}`)).toBeHidden();
  await expect(ios.locator(".legal")).not.toContainText("Paddle", { useInnerText: true });
  // Buying in the iPhone app (decisions 2026-12-25): Apple's renewal, cancelling and refunds, and both sites.
  await expect(ios.locator("#buying-in-the-iphone-app")).toBeVisible();
  const apple = ios.locator("#buying-in-the-iphone-app + p");
  await expect(apple).toContainText("renews automatically");
  await expect(apple).toContainText("Settings (your name → Subscriptions)");
  await expect(apple).toContainText("reportaproblem.apple.com");
  await expect(apple).toContainText("opens both sites");
  await ios.close();
  // On the website (a new tab, so no app in its session) every part is there.
  const web = await page.context().newPage();
  await web.goto("/en/terms-of-service/");
  for (const id of [...paid, "buying-in-the-iphone-app"]) await expect(web.locator(`#${id}`)).toBeVisible();
  await expect(web.locator("#payment + p")).toContainText("Paddle.com is the Merchant of Record");
  await expect(web.locator('.crumbs a[href="/en/pricing/"]')).toBeVisible();
  await web.close();
});

test("a discount code from a link is kept for the session, for Paddle's checkout", async ({ page }) => {
  await page.goto("/en/?discount=FAMILY-10");
  await page.goto("/en/scholars/");
  expect(await page.evaluate(() => sessionStorage.getItem("nahwi-discount"))).toBe("FAMILY-10");
});

// The news of naḥw and ṣarf comes from The Mantiqi's feed (scripts/parent-news.js): only its field `nahw` is shown.
const parentFeed = `<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>The Mantiqi</title>
<item><title>A new edition of al-Kāfiya</title><link>https://example.org/kafiya</link><pubDate>Thu, 26 Nov 2026 12:00:00 GMT</pubDate><category>nahw</category><category>edition</category><description>A gist about al-Kāfiya — Original title. Summary.</description></item>
<item><title>A study of kalām</title><link>https://example.org/kalam</link><pubDate>Wed, 25 Nov 2026 12:00:00 GMT</pubDate><category>kalam</category><category>study</category><description>Not for The Nahwi — Title. Summary.</description></item>
</channel></rss>`;

test("the news page and the home page show The Mantiqi's news of naḥw and ṣarf, and only that", async ({ page }) => {
  await page.route("https://themantiqi.com/**", (r) => r.fulfill({ status: 200, contentType: "application/rss+xml", headers: { "Access-Control-Allow-Origin": "*" }, body: parentFeed }));
  await page.goto("/en/news/");
  const list = page.locator("[data-parent-news-list]");
  await expect(list.locator("li")).toHaveCount(1);
  await expect(list).toContainText("A new edition of al-Kafiya");
  await expect(list).toContainText("A gist about al-Kafiya");
  await expect(list.locator("a").first()).toHaveAttribute("href", "https://example.org/kafiya");
  await expect(page.locator("a", { hasText: "All news on nahw and sarf at The Mantiqi" }).first()).toHaveAttribute("href", "https://themantiqi.com/en/news/#field=nahw");
  await page.goto("/en/");
  await expect(page.locator(".home-news [data-parent-news-list] li")).toHaveCount(1);
});

test("without The Mantiqi's feed the news page says so and still links there", async ({ page }) => {
  await page.route("https://themantiqi.com/**", (r) => r.abort());
  await page.goto("/en/news/");
  await expect(page.locator("[data-parent-news-state]")).toContainText("see all the news at The Mantiqi");
  await expect(page.locator("[data-parent-news-list]")).toBeHidden();
});

test("The Nahwi names The Mantiqi as its parent site, with its address", async ({ page }) => {
  await page.goto("/en/");
  await expect(page.locator(".kb-parent a")).toHaveAttribute("href", "https://themantiqi.com/");
  await expect(page.locator(".footer-parent")).toContainText("The Nahwi is a site of The Mantiqi");
  await expect(page.locator(".social-links a[href='mailto:info@themantiqi.com']")).toBeVisible();
});

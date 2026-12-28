import { expect, test } from "@playwright/test";

// The main pages on desktop and phone: no page scrolls sideways, no script error, every photo loads.

const pages = ["/en/", "/en/study/", "/en/study/mabadi/", "/en/study/mabadi/certificate/", "/en/text/mabadi/", "/en/curricula/", "/en/curricula/ottoman-path/", "/en/terms/fail/", "/en/practice/", "/en/tools/tasrif/", "/en/books/", "/en/books/kafiya/", "/en/books/izzi/", "/en/books/sharh-ibn-aqil/", "/en/books/marah/", "/en/study/ajurrumiyya/", "/en/study/ajurrumiyya/9/", "/en/text/ajurrumiyya/", "/en/scholars/ibn-ajurrum/", "/en/glossary/hal/", "/en/scholars/", "/en/scholars/ibn-malik/", "/en/scholars/generations/", "/en/tabaqat/", "/en/tabaqat/nuzhat/", "/en/tabaqat/nuzhat/abu-al-aswad/", "/en/tabaqat/bughya/", "/en/tabaqat/bughya/ibn-malik/", "/en/tabaqat/akhbar/", "/en/tabaqat/akhbar/mazini/", "/ar/tabaqat/akhbar/mazini/", "/en/nahw/", "/en/nahw/what-is-sarf/", "/en/glossary/", "/en/glossary/fail/", "/en/news/", "/en/updates/", "/en/about/", "/en/contact/", "/en/account/", "/en/pricing/", "/en/terms-of-service/"];

for (const path of pages) {
  test(`${path} fits the screen and runs without errors`, async ({ page }) => {
    const errors: string[] = [];
    // The parent site's news feed allows only thenahwi.com: answered here with an empty feed (e2e/tools.spec.ts tests it).
    await page.route("https://themantiqi.com/**", (r) => r.fulfill({ status: 200, contentType: "application/rss+xml", headers: { "Access-Control-Allow-Origin": "*" }, body: '<?xml version="1.0"?><rss version="2.0"><channel></channel></rss>' }));
    page.on("pageerror", (e) => errors.push(e.message));
    page.on("console", (m) => { if (m.type() === "error" && !/Failed to load resource/.test(m.text())) errors.push(m.text()); });
    const res = await page.goto(path);
    expect(res?.status(), "page exists").toBe(200);
    await page.waitForLoadState("load");
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    expect(overflow, "page scrolls sideways").toBeLessThanOrEqual(1);
    const broken = await page.evaluate(() => [...document.images].filter((i) => i.loading !== "lazy" && i.complete && i.naturalWidth === 0).map((i) => i.currentSrc || i.src));
    expect(broken, "broken images").toEqual([]);
    expect(errors, "script errors").toEqual([]);
  });
}

// The words of the menu are longer in some languages: on no desktop width does the menu run into the tools beside it.
test("the menu keeps clear of the tools in every language", async ({ page }, info) => {
  test.skip(info.project.name !== "desktop", "phones have the menu at the bottom");
  await page.route("https://themantiqi.com/**", (r) => r.abort());
  for (const locale of ["en", "nl", "ur", "fa", "tr", "id", "ru", "fr", "ar"]) {
    await page.goto(`/${locale}/glossary/`);
    for (const width of [905, 1000, 1065, 1125, 1200, 1245, 1280, 1440]) {
      await page.setViewportSize({ width, height: 700 });
      const over = await page.evaluate(() => {
        const box = (e: Element) => e.getBoundingClientRect();
        const items = [...document.querySelectorAll(".site-nav a, .header-tools > *, .site-bar > .nav-study, .site-bar > .brand")].filter((e) => box(e).width > 1 && box(e).height > 1);
        return items.flatMap((a, i) => items.slice(i + 1).filter((b) => Math.min(box(a).right, box(b).right) - Math.max(box(a).left, box(b).left) > 1 && Math.min(box(a).bottom, box(b).bottom) - Math.max(box(a).top, box(b).top) > 1).map((b) => `${a.textContent?.trim()} / ${b.textContent?.trim()}`));
      });
      expect(over, `${locale} at ${width}`).toEqual([]);
    }
  }
});

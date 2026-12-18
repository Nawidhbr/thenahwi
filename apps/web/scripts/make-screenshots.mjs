// Makes the screenshots of the site for the app stores and the manifest, and the Google Play feature graphic, from the
// built site (apps/web/dist: `npm run build`), as a reader some weeks in: al-Mabadi (level 0, the introduction)
// passed, 27 of 27, and the Indian path chosen, so level 1 is next; five lessons due for review, a test on most days
// of the last month; not signed in. Light mode, English.
//
//   apps/web/public/screenshots/narrow-*.webp   540×960   the manifest (installing the site), 360×640 at 1.5
//   apps/web/public/screenshots/wide-*.webp     1280×720  the manifest
//   store/android/screenshots/phone-*.png       1080×1920 Google Play "Phone screenshots" (?source=android)
//   store/android/screenshots/tablet-*.png      1800×3200 Google Play tablet screenshots (9:16), 900×1600 at 2
//   store/android/screenshots/wide-*.png        1280×720  Chromebook, if wanted
//   store/android/feature-graphic.png           1024×500  Google Play's feature graphic, in the Atlas look
//   store/ios/screenshots/iphone-*.jpg          1320×2868 App Store 6.9" iPhone (?source=ios)
//   store/ios/screenshots/ipad-*.jpg            2064×2752 App Store 13" iPad (?source=ios)
//
// The Android and iPhone shots open with ?source=android and ?source=ios, so the pages look as in each app (no
// payments). Google Play takes up to 8 MB an image, at 9:16 or 16:9. The home page's short film is shown still on its
// first frame, the painted vault (its poster): with less motion, as here, the page would show the film's last frame,
// the logo on a dark vault. Requests outside the build are not made (the news feed, analytics). Run from the
// repository root after `npm run build`, while no other build runs (it would rewrite dist; where builds share a lock,
// take it: `flock /tmp/nahwi-gen.lock node …`):
//   node apps/web/scripts/make-screenshots.mjs
// Make them again after a visible change to these pages.
import { createRequire } from "node:module";
import { spawn } from "node:child_process";
import { readFileSync, mkdirSync, existsSync } from "node:fs";

const root = new URL("../../../", import.meta.url).pathname;
const require = createRequire(import.meta.url);
const { chromium } = require("playwright");
const sharp = require("sharp");
const dist = `${root}apps/web/dist`;
const PORT = Number(process.env.PORT ?? 4391);
const SITE = `http://localhost:${PORT}`;

// The pages (the same as before the redesign): [name, path].
const PAGES = {
  home: "/en/",
  study: "/en/study/",
  term: "/en/terms/kalam/",
  tasrif: "/en/tools/tasrif/",
  progress: "/en/study/progress/",
  glossary: "/en/glossary/masdar/",
  scholar: "/en/scholars/ibn-malik/",
};
for (const path of Object.values(PAGES)) if (!existsSync(`${dist}${path}index.html`)) throw new Error(`${path} is not in apps/web/dist: build the site first`);

const ALL = ["home", "study", "term", "tasrif", "progress", "glossary", "scholar"];
const SETS = [
  // folder, file name (n = 1-based number, name = page), pages, viewport, scale, query (source), user agent (ua), type
  { dir: "apps/web/public/screenshots", file: (n, name) => `narrow-${name}.webp`, pages: ["home", "study", "progress"], viewport: { width: 360, height: 640 }, scale: 1.5, mobile: true, type: "webp" },
  { dir: "apps/web/public/screenshots", file: (n, name) => `wide-${name}.webp`, pages: ["home", "progress"], viewport: { width: 1280, height: 720 }, scale: 1, type: "webp" },
  { dir: "store/android/screenshots", file: (n, name) => `phone-${n}-${name}.png`, pages: ALL, viewport: { width: 360, height: 640 }, scale: 3, mobile: true, source: "android", ua: "android", type: "png" },
  // The tablet as The Mantiqi's (scripts/store-screenshots.mjs there): 900×1600 at 2, so 1800×3200.
  { dir: "store/android/screenshots", file: (n, name) => `tablet-${n}-${name}.png`, pages: ALL, viewport: { width: 900, height: 1600 }, scale: 2, mobile: true, source: "android", ua: "androidTablet", type: "png" },
  { dir: "store/android/screenshots", file: (n, name) => `wide-${n}-${name}.png`, pages: ["home", "progress"], viewport: { width: 1280, height: 720 }, scale: 1, source: "android", ua: "android", type: "png" },
  { dir: "store/ios/screenshots", file: (n, name) => `iphone-${n}-${name}.jpg`, pages: ALL, viewport: { width: 440, height: 956 }, scale: 3, mobile: true, source: "ios", ua: "iphone", type: "jpeg" },
  { dir: "store/ios/screenshots", file: (n, name) => `ipad-${n}-${name}.jpg`, pages: ALL, viewport: { width: 1032, height: 1376 }, scale: 2, mobile: true, source: "ios", ua: "ipad", type: "jpeg" },
];
const UA = {
  android: "Mozilla/5.0 (Linux; Android 15; Pixel 9) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/142.0 Mobile Safari/537.36",
  androidTablet: "Mozilla/5.0 (Linux; Android 15; Pixel Tablet) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/142.0 Safari/537.36",
  iphone: "Mozilla/5.0 (iPhone; CPU iPhone OS 26_1 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Mobile/15E148 TheNahwiApp/1 (iOS)",
  ipad: "Mozilla/5.0 (iPad; CPU OS 26_1 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Mobile/15E148 TheNahwiApp/1 (iOS)",
};

// The home page's film (pages/[locale]/index.astro): its poster is its first frame, the painted vault.
const home = readFileSync(`${dist}${PAGES.home}index.html`, "utf8");
const filmPoster = home.match(/<video\b[^>]*\bclass="home-hero-video"[^>]*>/)?.[0].match(/\bposter="([^"]+)"/)?.[1];
// Stops the film on its first frame. With less motion (as here) scripts/hero-video.js has already taken its sources
// away and shown the last frame instead, so the poster is put back (currentSrc may still name the film then, so it is
// not a sign that the film plays). A film that still has its sources is paused and set to 0 as well.
const stillFilm = async (poster) => {
  for (const v of document.querySelectorAll("video.home-hero-video")) {
    v.removeAttribute("autoplay");
    v.pause();
    if (poster) {
      v.poster = poster;
      const img = new Image();
      img.src = poster;
      await img.decode().catch(() => {});
    }
    if (v.querySelector("source") || v.getAttribute("src")) {
      v.currentTime = 0;
      if (v.seeking) await new Promise((ok) => { v.addEventListener("seeked", ok, { once: true }); setTimeout(ok, 3000); });
    }
  }
};

// The reader: al-Mabadi's terms passed with 8 to 10 out of 10.
const data = readFileSync(`${dist}/en/study-data.js`, "utf8");
const vars = JSON.parse(data.slice(data.indexOf("{"), data.indexOf("};") + 1));
const terms = vars.path.filter((p) => !p.t && p.q !== undefined).map((p) => p.s);
const scores = Object.fromEntries(terms.map((s, i) => [s, i % 5 === 0 ? 8 : i % 3 === 0 ? 9 : 10]));
const reader = ([scores, visited]) => {
  try {
    if (localStorage.getItem("scores")) return;
    const day = (n) => {
      const d = new Date();
      d.setDate(d.getDate() + n);
      return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
    };
    const slugs = JSON.parse(visited);
    localStorage.setItem("scores", scores);
    localStorage.setItem("visited", visited);
    localStorage.setItem("madrasa", "indian");
    // Five lessons due (from the last days), the others later.
    localStorage.setItem("nahwi-review", JSON.stringify(Object.fromEntries(slugs.map((s, i) => [s, i < 5 ? { due: day(i - 5), n: 1 } : { due: day(1 + ((i * 3) % 20)), n: 2 + (i % 3) }]))));
    // A test or more on most days of the last month, today's goal met.
    const days = {};
    for (let k = 0; k < 30; k++) if (k % 4 !== 3) days[day(-k)] = 1 + (k % 3);
    localStorage.setItem("nahwi-days", JSON.stringify(days));
  } catch {}
};

// The built site, on a port of its own (the end-to-end tests use 4321).
const server = spawn(process.execPath, [`${root}scripts/serve-dist.mjs`, dist, String(PORT)], { stdio: ["ignore", "pipe", "inherit"] });
await new Promise((ok, fail) => {
  server.stdout.on("data", (b) => String(b).includes("serving") && ok());
  server.on("exit", (code) => fail(new Error(`the server stopped (${code})`)));
});

const browser = await chromium.launch();
try {
  for (const set of SETS) {
    mkdirSync(`${root}${set.dir}`, { recursive: true });
    const ctx = await browser.newContext({ viewport: set.viewport, deviceScaleFactor: set.scale, isMobile: !!set.mobile, hasTouch: !!set.mobile, userAgent: UA[set.ua], colorScheme: "light", locale: "en-GB", reducedMotion: "reduce" });
    await ctx.route((url) => !url.href.startsWith(SITE), (route) => route.abort());
    await ctx.addInitScript(reader, [JSON.stringify(scores), JSON.stringify(terms)]);
    const page = await ctx.newPage();
    // The first page marks the session as the app's (head-settings.js).
    await page.goto(`${SITE}/en/${set.source ? `?source=${set.source}` : ""}`, { waitUntil: "networkidle" });
    for (const [i, name] of set.pages.entries()) {
      await page.goto(SITE + PAGES[name], { waitUntil: "networkidle" });
      await page.evaluate(() => document.fonts.ready);
      if (name === "home") await page.evaluate(stillFilm, filmPoster);
      await page.waitForTimeout(400);
      const shot = await page.screenshot({ type: set.type === "jpeg" ? "jpeg" : "png", quality: set.type === "jpeg" ? 90 : undefined });
      const file = `${root}${set.dir}/${set.file(i + 1, name)}`;
      if (set.type === "webp") await sharp(shot).webp({ quality: 82 }).toFile(file);
      else if (set.type === "png") await sharp(shot).png({ compressionLevel: 9, palette: false }).toFile(file);
      else await sharp(shot).toFile(file);
      const app = await page.evaluate(() => document.documentElement.dataset.app || "-");
      console.log(`${set.dir}/${set.file(i + 1, name)}`, app);
    }
    await ctx.close();
  }

  // The feature graphic (1024×500): the icon, the kicker in the one blue, the name in Noto Kufi Arabic with the Arabic
  // under it, a thin ink rule and one line in Inter. Colours from the tokens (global.css, light), fonts from the
  // site's own packages.
  const css = readFileSync(`${root}apps/web/src/styles/global.css`, "utf8");
  const token = (name) => css.match(new RegExp(`--${name}:\\s*(#[0-9a-fA-F]{6})\\s*;`))[1];
  const C = { ground: token("ground"), ink: token("ink"), ink2: token("ink-2"), blue: token("blue"), hairline: token("hairline") };
  const font = (pkg, file) => `file://${root}node_modules/@fontsource-variable/${pkg}/files/${file}`;
  const icon = readFileSync(`${root}apps/web/public/favicon.svg`, "utf8").replace("<svg ", '<svg class="icon" ');
  const graphic = `<!doctype html><html lang="en"><head><meta charset="utf-8"><style>
@font-face { font-family: Inter; font-weight: 100 900; src: url(${font("inter", "inter-latin-wght-normal.woff2")}); }
@font-face { font-family: Kufi; font-weight: 100 900; src: url(${font("noto-kufi-arabic", "noto-kufi-arabic-latin-wght-normal.woff2")}); unicode-range: U+0000-00FF; }
@font-face { font-family: Kufi; font-weight: 100 900; src: url(${font("noto-kufi-arabic", "noto-kufi-arabic-arabic-wght-normal.woff2")}); unicode-range: U+0600-06FF, U+0750-077F, U+08A0-08FF, U+FB50-FDFF, U+FE70-FEFF; }
html, body { margin: 0; width: 1024px; height: 500px; background: ${C.ground}; color: ${C.ink}; overflow: hidden; }
body { display: grid; grid-template-columns: 216px 1fr; gap: 56px; align-items: center; padding: 0 72px; box-sizing: border-box; font-family: Inter, sans-serif; }
.icon { width: 216px; height: 216px; display: block; }
.kicker { margin: 0 0 14px; color: ${C.blue}; font-size: 15px; font-weight: 700; letter-spacing: 0.12em; text-transform: uppercase; }
h1 { margin: 0; font-family: Kufi, sans-serif; font-weight: 700; font-size: 68px; line-height: 1.15; }
.ar { margin: 4px 0 22px; font-family: Kufi, sans-serif; font-weight: 600; font-size: 40px; line-height: 1.5; }
.line { margin: 0; padding-top: 18px; border-top: 1px solid ${C.ink}; color: ${C.ink2}; font-size: 21px; line-height: 1.45; max-width: 34em; }
</style></head><body>${icon}<div><p class="kicker">Sarf and nahw · Arabic grammar</p><h1>The Nahwi</h1><p class="ar" lang="ar">النَّحْوِيّ</p><p class="line">The books of the madrasa, sarf first, then nahw: lessons, tests, tikrar and a conjugation tool.</p></div></body></html>`;
  const page = await browser.newPage({ viewport: { width: 1024, height: 500 }, deviceScaleFactor: 1 });
  await page.setContent(graphic, { waitUntil: "load" });
  await page.evaluate(() => document.fonts.ready);
  await sharp(await page.screenshot()).png({ compressionLevel: 9 }).toFile(`${root}store/android/feature-graphic.png`);
  console.log("store/android/feature-graphic.png");
  await page.close();
} finally {
  await browser.close();
  server.kill();
}

// Makes the screenshots of the site for the app stores and the manifest, and the Google Play feature graphic, from the
// built site (apps/web/dist: `npm run build`), as a reader some months in on the Indian path: al-Mabadi (level 0, the
// introduction) and levels 1 and 2 passed, and on level 3 al-Kafiya passed up to lesson 19 and al-Shafiya up to lesson
// 6, so al-Kafiya's lesson 20 is next; five lessons due for review, a test on most days of the last month; signed in
// (with Google) and with full access from the one subscription for The Nahwi and The Mantiqi, so the header shows the
// account's initial. Supabase is answered here, as in the end-to-end tests: nothing is sent to it. Light mode,
// English.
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
//   node apps/web/scripts/make-screenshots.mjs        (ONLY=graphic before it: the feature graphic alone)
// Make them again after a visible change to these pages.
import { createRequire } from "node:module";
import { spawn } from "node:child_process";
import { readFileSync, writeFileSync, rmSync, mkdirSync, existsSync } from "node:fs";

const root = new URL("../../../", import.meta.url).pathname;
const require = createRequire(import.meta.url);
const { chromium } = require("playwright");
const sharp = require("sharp");
const dist = `${root}apps/web/dist`;
const PORT = Number(process.env.PORT ?? 4391);
const SITE = `http://localhost:${PORT}`;

// The pages: [name, path]. The sixth was the glossary's al-masdar until 25 December 2026; it is now a lesson of level 3,
// al-Kafiya's lesson 20, the one this reader is at.
const PAGES = {
  home: "/en/",
  study: "/en/study/",
  term: "/en/terms/kalam/",
  tasrif: "/en/tools/tasrif/",
  progress: "/en/study/progress/",
  kafiya: "/en/study/kafiya/20/",
  scholar: "/en/scholars/ibn-malik/",
};
for (const path of Object.values(PAGES)) if (!existsSync(`${dist}${path}index.html`)) throw new Error(`${path} is not in apps/web/dist: build the site first`);

const ALL = ["home", "study", "term", "tasrif", "progress", "kafiya", "scholar"];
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

// The reader: al-Mabadi's terms, every lesson of the Indian path's levels 1 and 2, al-Kafiya 1–19 and al-Shafiya 1–6
// passed with 8 to 10 out of 10.
const data = readFileSync(`${dist}/en/study-data.js`, "utf8");
const vars = JSON.parse(data.slice(data.indexOf("{"), data.indexOf("};") + 1));
const terms = vars.path.filter((p) => !p.t && p.q !== undefined).map((p) => p.s);
const curriculum = JSON.parse(readFileSync(`${root}packages/content/curriculum.json`, "utf8"));
const indian = curriculum.paths.find((p) => p.id === "indian");
const lessonsOf = (id, upTo = Infinity) => Object.values(vars.tracks).find((t) => t.id === id).l.slice(0, upTo).map((p) => p.s);
const passed = [
  ...terms,
  ...indian.levels.filter((l) => l.n < 3).flatMap((l) => [...(l.sarf ?? []), ...(l.nahw ?? [])]).flatMap((id) => lessonsOf(id)),
  ...lessonsOf("kafiya", 19),
  ...lessonsOf("shafiya", 6),
];
const scores = Object.fromEntries(passed.map((s, i) => [s, i % 5 === 0 ? 8 : i % 3 === 0 ? 9 : 10]));

// The account: signed in with Google, full access until next year from The Mantiqi's licences (one subscription for
// both sites). The session is put where supabase-js keeps it (AUTH_STORAGE_KEY, "nahwi-auth"), and every request to
// the project is answered by `supabase` below.
const SUPABASE = readFileSync(`${root}apps/web/src/config/supabase-public.ts`, "utf8").match(/url: "([^"]+)"/)[1];
const user = { id: "11111111-1111-1111-1111-111111111111", aud: "authenticated", role: "authenticated", email: "amina@example.org", app_metadata: { provider: "google" }, user_metadata: { full_name: "Amina", name: "Amina" }, created_at: "2026-10-01T12:00:00Z" };
const session = () => ({ access_token: "screenshots", refresh_token: "screenshots", token_type: "bearer", expires_in: 3600, expires_at: Math.floor(Date.now() / 1000) + 3600, user });
const licence = { starts_at: new Date(Date.now() - 60 * 86400e3).toISOString(), ends_at: new Date(Date.now() + 300 * 86400e3).toISOString(), manage_url: null, update_url: null };
const supabase = async (route) => {
  const req = route.request();
  const json = (body) => route.fulfill({ status: 200, contentType: "application/json", headers: { "access-control-allow-origin": "*", "access-control-allow-headers": "*" }, body: JSON.stringify(body) });
  if (req.method() === "OPTIONS") return json({});
  let sent = null;
  try { sent = req.postDataJSON(); } catch {}
  switch (new URL(req.url()).pathname) {
    case "/auth/v1/user": return json(user);
    case "/auth/v1/token": return json(session());
    case "/rest/v1/rpc/merge_scores": return json(Object.entries(sent?.incoming ?? {}).map(([key, score]) => ({ key, score })));
    case "/rest/v1/rpc/merge_visited": return json(sent?.incoming ?? []);
    case "/rest/v1/profiles": return json([{ madrasa: "indian" }]);
    case "/rest/v1/rpc/mantiqi_licences": return json([licence]);
    case "/rest/v1/rpc/is_moderator": return json(false);
    default: return json([]);
  }
};
const reader = ([scores, visited, session]) => {
  try {
    if (localStorage.getItem("scores")) return;
    localStorage.setItem("nahwi-auth", session);
    const day = (n) => {
      const d = new Date();
      d.setDate(d.getDate() + n);
      return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
    };
    localStorage.setItem("scores", scores);
    localStorage.setItem("visited", visited);
    localStorage.setItem("madrasa", "indian");
    // Five lessons due (from the last days), the others later.
    const done = Object.keys(JSON.parse(scores));
    localStorage.setItem("nahwi-review", JSON.stringify(Object.fromEntries(done.map((s, i) => [s, i < 5 ? { due: day(i - 5), n: 1 } : { due: day(1 + ((i * 3) % 20)), n: 2 + (i % 3) }]))));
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
  for (const set of process.env.ONLY === "graphic" ? [] : SETS) {
    mkdirSync(`${root}${set.dir}`, { recursive: true });
    const ctx = await browser.newContext({ viewport: set.viewport, deviceScaleFactor: set.scale, isMobile: !!set.mobile, hasTouch: !!set.mobile, userAgent: UA[set.ua], colorScheme: "light", locale: "en-GB", reducedMotion: "reduce" });
    await ctx.route((url) => !url.href.startsWith(SITE) && !url.href.startsWith(SUPABASE), (route) => route.abort());
    await ctx.route(`${SUPABASE}/**`, supabase);
    await ctx.addInitScript(reader, [JSON.stringify(scores), JSON.stringify(terms), JSON.stringify(session())]);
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

  // The feature graphic (1024×500), on the bar's green: the logo as the bar shows it (white, the letter green), the kicker
  // in gold, the name in Noto Kufi Arabic with the Arabic under it, a gold rule and one line in Inter. Colours from the tokens (global.css, light), fonts from the
  // site's own packages.
  const css = readFileSync(`${root}apps/web/src/styles/global.css`, "utf8");
  const token = (name) => css.match(new RegExp(`--${name}:\\s*(#[0-9a-fA-F]{6})\\s*;`))[1];
  const C = { bar: token("bar"), onBar: token("on-bar"), sub: token("on-bar-sub"), gold: token("gold") };
  const font = (pkg, file) => `file://${root}node_modules/@fontsource-variable/${pkg}/files/${file}`;
  const icon = readFileSync(`${root}apps/web/public/favicon.svg`, "utf8").replace("<svg ", '<svg class="icon" ').replaceAll(C.onBar, "#LETTER").replaceAll(C.bar, C.onBar).replaceAll("#LETTER", C.bar);
  const graphic = `<!doctype html><html lang="en"><head><meta charset="utf-8"><style>
@font-face { font-family: Inter; font-weight: 100 900; src: url(${font("inter", "inter-latin-wght-normal.woff2")}); }
@font-face { font-family: Kufi; font-weight: 100 900; src: url(${font("noto-kufi-arabic", "noto-kufi-arabic-latin-wght-normal.woff2")}); unicode-range: U+0000-00FF; }
@font-face { font-family: Kufi; font-weight: 100 900; src: url(${font("noto-kufi-arabic", "noto-kufi-arabic-arabic-wght-normal.woff2")}); unicode-range: U+0600-06FF, U+0750-077F, U+08A0-08FF, U+FB50-FDFF, U+FE70-FEFF; }
html, body { margin: 0; width: 1024px; height: 500px; background: ${C.bar}; color: ${C.onBar}; overflow: hidden; }
body { display: grid; grid-template-columns: 216px 1fr; gap: 56px; align-items: center; padding: 0 72px; box-sizing: border-box; font-family: Inter, sans-serif; }
.icon { width: 216px; height: 216px; display: block; }
.kicker { margin: 0 0 14px; color: ${C.gold}; font-size: 15px; font-weight: 700; letter-spacing: 0.12em; text-transform: uppercase; }
h1 { margin: 0; font-family: Kufi, sans-serif; font-weight: 700; font-size: 68px; line-height: 1.15; }
.ar { margin: 4px 0 22px; font-family: Kufi, sans-serif; font-weight: 600; font-size: 40px; line-height: 1.5; }
.line { margin: 0; padding-top: 18px; border-top: 2px solid ${C.gold}; color: ${C.sub}; font-size: 21px; line-height: 1.45; max-width: 34em; }
</style></head><body>${icon}<div><p class="kicker">Sarf and nahw · Arabic grammar</p><h1>The Nahwi</h1><p class="ar" lang="ar">النَّحْوِيّ</p><p class="line">The books of the madrasa, sarf first, then nahw: lessons, tests, tikrar and a conjugation tool.</p></div></body></html>`;
  const page = await browser.newPage({ viewport: { width: 1024, height: 500 }, deviceScaleFactor: 1 });
  // From a file, not setContent: a blank page may not load the fonts from disk.
  const tmp = `${root}store/android/.feature-graphic.html`;
  writeFileSync(tmp, graphic);
  await page.goto(`file://${tmp}`, { waitUntil: "load" });
  await page.evaluate(() => document.fonts.ready);
  await sharp(await page.screenshot()).png({ compressionLevel: 9 }).toFile(`${root}store/android/feature-graphic.png`);
  rmSync(tmp);
  console.log("store/android/feature-graphic.png");
  await page.close();
} finally {
  await browser.close();
  server.kill();
}

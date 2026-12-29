/**
 * Makes the share images (og:image, 1200×630 JPEG) in public/og/ in the Atlas look (docs/redesign-atlas.md): for every
 * photo in public/photos/ the photo in black and white beside a white panel with the logo (the green square), the Arabic
 * name in Noto Kufi Arabic, the name and the tagline in Inter in ink under a gold rule, and the address in green; and default.jpg (the home page's photo). Run after adding photos:
 *   NODE_PATH=$(npm root -g) node apps/web/scripts/make-og.cjs
 * (needs Playwright; not part of the build, the images are committed).
 */
const { chromium } = require("playwright");
const fs = require("fs");
const path = require("path");

const web = path.join(__dirname, "..");
const root = path.join(web, "..", "..");
const photos = path.join(web, "public", "photos");
const out = path.join(web, "public", "og");
fs.mkdirSync(out, { recursive: true });
const font = (pkg, file) => "file://" + path.join(root, "node_modules", "@fontsource-variable", pkg, "files", file);
const en = JSON.parse(fs.readFileSync(path.join(web, "src", "i18n", "en.json"), "utf8"));
// "Ṣarf and naḥw: Arabic grammar as the madrasa teaches it" → the part after the colon, under the name.
// Latin letters without marks, as the site shows them (src/lib/plain-latin.ts).
const plain = (t) => t.replace(/[\u02BB\u02BC\u02BE\u02BF]/g, "'").replace(/[\u00C0-\u024F\u1E00-\u1EFF]/g, (m) => { const b = m.normalize("NFD").replace(/[\u0300-\u036F]/g, ""); return /^[A-Za-z]$/.test(b) ? b : m; });
const tagline = plain(en.meta.tagline.replace(/^[^:]*:\s*/, ""));

// The colours of src/styles/global.css, light: ground, ink, the lead's ink, hairline, the bar, the green and the gold.
const C = { ground: "#ffffff", ink: "#0e1f18", ink2: "#33463d", hairline: "#dce7df", bar: "#0d3b29", accent: "#14613f", gold: "#e6c468" };
const page = (photo) => `<!doctype html><html><head><meta charset="utf-8"><style>
@font-face { font-family: Inter; font-weight: 100 900; src: url(${font("inter", "inter-latin-wght-normal.woff2")}); }
@font-face { font-family: Kufi; font-weight: 100 900; src: url(${font("noto-kufi-arabic", "noto-kufi-arabic-arabic-wght-normal.woff2")}); }
html, body { margin: 0; width: 1200px; height: 630px; background: ${C.ground}; overflow: hidden; }
.wrap { display: grid; grid-template-columns: 520px 680px; height: 630px; }
.photo { background: url("file://${path.join(photos, photo + "-1600.webp")}") center / cover; filter: grayscale(1) contrast(1.12); }
.panel { color: ${C.ink}; padding: 60px 68px 52px; display: flex; flex-direction: column; font-family: Inter, sans-serif; border-inline-start: 1px solid ${C.hairline}; }
.top { display: flex; align-items: center; justify-content: space-between; }
.mark { width: 76px; height: 76px; display: block; }
.ar { font-family: Kufi, sans-serif; font-weight: 700; font-size: 46px; line-height: 1.4; direction: rtl; color: ${C.ink}; }
h1 { font-size: 84px; line-height: 1; margin: 64px 0 0; letter-spacing: -0.02em; font-weight: 750; }
.rule { height: 0; width: 96px; border-top: 6px solid ${C.gold}; margin: 32px 0 24px; }
p { font-size: 30px; line-height: 1.35; margin: 0; color: ${C.ink2}; font-weight: 400; }
.url { margin-top: auto; font-size: 24px; color: ${C.accent}; letter-spacing: 0.02em; font-weight: 600; }
</style></head><body><div class="wrap"><div class="photo"></div><div class="panel">
<div class="top"><svg class="mark" viewBox="0 0 512 512"><rect width="512" height="512" fill="${C.bar}"/><g transform="translate(0 10)"><path d="M150 200H194V328H318V200H362V372H150Z" fill="${C.ground}" fill-rule="evenodd"/><rect x="232" y="120" width="48" height="48" fill="${C.ground}"/></g></svg>
<div class="ar">النَّحْوِيّ</div></div>
<h1>The Nahwi</h1>
<div class="rule"></div>
<p>${tagline.charAt(0).toUpperCase() + tagline.slice(1)}</p>
<div class="url">thenahwi.com</div>
</div></div></body></html>`;

(async () => {
  const names = fs.readdirSync(photos).filter((f) => f.endsWith("-1600.webp")).map((f) => f.replace(/-1600\.webp$/, ""));
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1200, height: 630 } });
  const tmp = path.join(out, ".tmp.html");
  for (const [name, photo] of [...names.map((n) => [n, n]), ["default", "painted-vault-allah"]]) {
    fs.writeFileSync(tmp, page(photo));
    await p.goto("file://" + tmp);
    await p.evaluate(() => document.fonts.ready);
    await p.waitForTimeout(50);
    await p.screenshot({ path: path.join(out, `${name}.jpg`), type: "jpeg", quality: 82 });
  }
  fs.unlinkSync(tmp);
  await b.close();
  console.log(`${names.length + 1} share images in ${out}`);
})();

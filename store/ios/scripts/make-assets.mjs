// Makes the iPhone app's web files from the site (run from the repository root: node store/ios/scripts/make-assets.mjs):
// www/offline.html, the page the app shows when it cannot reach the site and has no copy yet (capacitor.config.json
// "errorPath"), in every live language, with the interface text of apps/web/src/i18n (app.offline…, app.retry), in the
// Atlas colours and with the header's mark; and www/index.html. Then `npx cap sync ios` in store/ios copies www into
// the Xcode project. The app icon and the launch image are made with the site's icons: apps/web/scripts/make-icons.mjs.
import { readFileSync, readdirSync, writeFileSync, mkdirSync } from "node:fs";

const root = new URL("../../../", import.meta.url);
const here = new URL("../", import.meta.url);
const i18n = new URL("apps/web/src/i18n/", root);
const en = JSON.parse(readFileSync(new URL("en.json", i18n), "utf8"));
const RTL = new Set(["ar", "ur", "fa"]);

// The text of each language, English where a translation is not there yet.
const texts = {};
for (const f of readdirSync(i18n).filter((f) => f.endsWith(".json"))) {
  const code = f.slice(0, -5);
  const d = JSON.parse(readFileSync(new URL(f, i18n), "utf8"));
  texts[code] = { title: d.app?.offlineTitle ?? en.app.offlineTitle, body: d.app?.offlineBody ?? en.app.offlineBody, retry: d.app?.retry ?? en.app.retry, dir: RTL.has(code) ? "rtl" : "ltr" };
}

const config = JSON.parse(readFileSync(new URL("capacitor.config.json", here), "utf8"));
const start = config.server.url;
// The header's mark (BaseLayout's .brand-mark): a deep green square, the letter in white (the other way round in dark mode).
const mark = `<svg aria-hidden="true" width="56" height="56" viewBox="0 0 512 512"><rect width="512" height="512" class="square"/><g transform="translate(0 10)" class="letter"><path d="M150 200H194V328H318V200H362V372H150Z" fill-rule="evenodd"/><rect x="232" y="120" width="48" height="48"/></g></svg>`;

const offline = `<!doctype html>
<html lang="en" dir="ltr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>The Nahwi</title>
<style>
  :root { color-scheme: light dark; --bg: #ffffff; --ink: #0e1f18; --muted: #51645a; --accent: #14613f; --on-accent: #ffffff; --mark: #0d3b29; --letter: #ffffff; }
  @media (prefers-color-scheme: dark) { :root { --bg: #0b1511; --ink: #e8f0eb; --muted: #98aba0; --accent: #6fca9b; --on-accent: #0b1511; --mark: #ffffff; --letter: #0d3b29; } }
  html, body { margin: 0; height: 100%; background: var(--bg); color: var(--ink); }
  body { font: 17px/1.5 -apple-system, system-ui, sans-serif; display: grid; place-items: center; padding: max(24px, env(safe-area-inset-top)) 24px max(24px, env(safe-area-inset-bottom)); box-sizing: border-box; }
  main { max-width: 26rem; }
  svg { display: block; margin-bottom: 28px; }
  svg .square { fill: var(--mark); }
  svg .letter { fill: var(--letter); }
  h1 { font-size: 1.6rem; line-height: 1.2; margin: 0 0 12px; }
  p { margin: 0 0 28px; color: var(--muted); }
  a { display: inline-block; background: var(--accent); color: var(--on-accent); text-decoration: none; font-weight: 600; padding: 14px 22px; }
</style>
</head>
<body>
<main>
  ${mark}
  <h1 id="title"></h1>
  <p id="body"></p>
  <a id="retry" href="${start}"></a>
</main>
<script>
  const T = ${JSON.stringify(texts)};
  const want = (navigator.languages || [navigator.language || "en"]).map((l) => String(l).slice(0, 2).toLowerCase());
  const code = want.find((l) => T[l]) || "en";
  const t = T[code];
  document.documentElement.lang = code;
  document.documentElement.dir = t.dir;
  document.getElementById("title").textContent = t.title;
  document.getElementById("body").textContent = t.body;
  document.getElementById("retry").textContent = t.retry;
</script>
</body>
</html>
`;
mkdirSync(new URL("www/", here), { recursive: true });
writeFileSync(new URL("www/offline.html", here), offline);
writeFileSync(new URL("www/index.html", here), `<!doctype html><meta charset="utf-8"><meta http-equiv="refresh" content="0; url=${start}"><title>The Nahwi</title>\n`);

console.log("www/offline.html and www/index.html written");

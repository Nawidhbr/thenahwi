#!/usr/bin/env node
/**
 * Tells Bing, Yandex and the other IndexNow engines which pages the live site has (https://www.indexnow.org).
 * Run by GitHub Actions after a production deploy (.github/workflows/indexnow.yml), at most once a day.
 * The key is public by design: the engines check that https://thenahwi.com/<key>.txt holds it.
 */
const SITE = process.env.SITE_URL || "https://thenahwi.com";
const KEY = "e598c0cec03fc5f8efc54e143bec02c0";

const text = async (url) => {
  const r = await fetch(url);
  if (!r.ok) throw new Error(`${url}: ${r.status}`);
  return r.text();
};
const locs = (xml) => [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);

const index = await text(`${SITE}/sitemap-index.xml`);
// What readers look for first: a run that is cut short has then left out the entries of the ṭabaqāt, not the glossary.
const rank = (url) => (/\/(glossary|books|nahw|sarf|tools)\//.test(url) ? 0 : /\/study\//.test(url) ? 1 : /\/tabaqat\//.test(url) ? 3 : 2);
const urls = (await Promise.all(locs(index).map(async (s) => locs(await text(s))))).flat().sort((a, b) => rank(a) - rank(b));
const host = new URL(SITE).host;
// IndexNow engines share what they receive, but each checks the key itself, so each is asked on its own and a refusal
// from one does not stop the others. Bing (api.indexnow.org) takes the key since 22 December 2026.
const ENGINES = ["https://api.indexnow.org/indexnow", "https://yandex.com/indexnow"];
// Large batches (10,000 is the most the protocol allows): with 100 at a time the 36,000 addresses took longer than the
// job may, and Yandex only ever heard of the Arabic pages. An engine that has not checked the key yet refuses a large
// batch (UserForbiddedToAccessSite); it is then asked once more with 100.
const LARGE = 2000;
const SMALL = 100;
let failed = false;
for (const engine of ENGINES) {
  let batch = LARGE;
  for (let i = 0; i < urls.length; i += batch) {
    let r;
    try {
      r = await fetch(engine, {
        method: "POST",
        headers: { "content-type": "application/json; charset=utf-8" },
        body: JSON.stringify({ host, key: KEY, keyLocation: `${SITE}/${KEY}.txt`, urlList: urls.slice(i, i + batch) }),
      });
    } catch (err) {
      // An engine that drops the connection after many batches (yandex.com did, 19 December 2026: "other side closed")
      // is throttling, like a 429: stop asking it this run, keep what it took, and go on to the next engine.
      console.log(`IndexNow ${new URL(engine).host}: connection lost after ${i} URLs (${err.cause?.code ?? err.message}), stopped this run`);
      break;
    }
    console.log(`IndexNow ${new URL(engine).host}: URLs ${i + 1}–${Math.min(urls.length, i + batch)}, answer ${r.status}`);
    // 403: this engine has not accepted the key (yet); the next engine is still asked.
    if (r.status === 403 && batch === LARGE && i === 0) { batch = SMALL; i = -batch; continue; }
    if (r.status === 403) { console.log(`IndexNow ${new URL(engine).host}: key not accepted, skipped this run`); break; }
    if (r.status >= 400 && r.status !== 429) { failed = true; break; }
    await new Promise((ok) => setTimeout(ok, 500));
  }
}
if (failed) process.exit(1);

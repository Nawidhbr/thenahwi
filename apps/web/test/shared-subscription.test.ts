import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import pricing from "../src/config/pricing.json";
import { SUPPORT } from "../src/config/site";

// One subscription for The Nahwi and The Mantiqi, and gifts through The Mantiqi's Stripe link (decisions 2026-12-19).
// The Nahwi sells The Mantiqi's own Paddle prices, so every purchase is written into The Mantiqi's licences by its
// webhook, and The Nahwi reads them too (lib/licences.ts, nahwi.mantiqi_licences(); the SQL is tested by
// supabase/tests/nahwi/run.sh, the reading by test/sync-merge.test.js and e2e/account.spec.ts).

const root = new URL("../../../", import.meta.url);
const read = (path: string) => readFileSync(new URL(path, root), "utf8");

describe("The Nahwi sells The Mantiqi's prices", () => {
  it("pricing.json holds real Paddle ids and the public client token, marked as The Mantiqi's", () => {
    expect(pricing.writtenBy).toBe("themantiqi");
    for (const id of [pricing.paddle.monthly, pricing.paddle.yearly, pricing.paddle.refill, pricing.paddle.lifetimeRetired]) {
      expect(id).toMatch(/^pri_01[a-z0-9]{24}$/);
    }
    expect(pricing.paddle.clientToken).toMatch(/^live_[0-9a-f]+$/);
    expect(JSON.stringify(pricing)).not.toContain("replace");
    // The prices of 26 November 2026 (The Mantiqi's decisions): €12 a month or €120 a year, and the country groups.
    expect(pricing.base).toEqual({ monthly: 12, yearly: 120 });
    expect(pricing.uk).toMatchObject({ currency: "GBP", monthly: 10, yearly: 100 });
    expect(pricing.middle).toMatchObject({ monthly: 5, yearly: 50 });
    expect(pricing.low).toMatchObject({ monthly: 3.5, yearly: 18 });
  });

  it("the paddle-prices workflow runs by hand only, and its script writes nothing into The Mantiqi's prices", () => {
    const wf = read(".github/workflows/paddle-prices.yml");
    expect(wf).not.toMatch(/^\s*push:/m);
    expect(wf).toMatch(/^\s*workflow_dispatch:/m);
    // With a key and an API address that answers nothing: a request would fail the run, so exit 0 means none was sent.
    const run = spawnSync(process.execPath, [new URL("scripts/paddle-prices.mjs", root).pathname], {
      env: { ...process.env, PADDLE_API_KEY: "pdl_test_key", PADDLE_API: "http://127.0.0.1:9" },
      encoding: "utf8",
      timeout: 20000,
    });
    expect(run.status).toBe(0);
    expect(run.stdout).toContain("Nothing sent");
  });

  it("the checkout names the site in custom_data, so The Mantiqi's webhook refills The Nahwi's hearts", () => {
    const src = read("apps/web/src/lib/paddle-client.ts");
    expect(src).toMatch(/export const SITE_OF_PAYMENT = "nahwi";/);
    expect(src).toMatch(/customData: \{ user_id: user\.id, site: SITE_OF_PAYMENT \}/);
    expect(src).toMatch(/customData: \{ user_id: user\.id, kind: "hearts", site: SITE_OF_PAYMENT \}/);
  });

  it("the site reads The Mantiqi's licences beside its own, for the locks and the account page", () => {
    expect(read("apps/web/src/lib/licences.ts")).toMatch(/supabase\.rpc\("mantiqi_licences"\)/);
    expect(read("apps/web/src/lib/account-sync.ts")).toMatch(/readLicences\(\)/);
    expect(read("apps/web/src/scripts/account-page.ts")).toMatch(/await readLicences\(\)/);
    for (const path of ["apps/web/src/lib/account-sync.ts", "apps/web/src/scripts/account-page.ts"]) {
      expect(read(path), path).not.toMatch(/from\("licences"\)/);
    }
  });
});

describe("gifts through The Mantiqi's Stripe link", () => {
  it("the gift button's link is The Mantiqi's Stripe Payment Link unless DONATE_URL says otherwise", () => {
    if (!process.env.DONATE_URL) expect(SUPPORT.donateUrl).toBe("https://buy.stripe.com/6oU8wOdkGg2g1rAe6x2VG00");
  });

  it("is never offered inside the apps (Android and iPhone)", () => {
    const css = read("apps/web/src/styles/atlas/chrome.css");
    expect(css).toMatch(/html\[data-app="android"\] \[data-support\]/);
    expect(css).toMatch(/html\[data-app="ios"\] :is\(\[data-support\]/);
    expect(read("apps/web/src/components/SupportDialog.astro")).toMatch(/if \(dialog && !document\.documentElement\.dataset\.app\)/);
  });
});

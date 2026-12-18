import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

// The Android app (store/android): a Trusted Web Activity of the site, which opens without a browser bar only when
// the site names the app and its signing keys in /.well-known/assetlinks.json.
const read = (path: string) => readFileSync(new URL(`../../../${path}`, import.meta.url), "utf8");

describe("the Android app's Digital Asset Links", () => {
  const links = JSON.parse(read("apps/web/public/.well-known/assetlinks.json"));
  it("name the app and let it handle the site's links", () => {
    expect(links).toHaveLength(1);
    expect(links[0].relation).toEqual(["delegate_permission/common.handle_all_urls"]);
    expect(links[0].target).toMatchObject({ namespace: "android_app", package_name: "com.thenahwi.app" });
  });
  it("hold SHA-256 fingerprints of signing keys: Google Play's app signing key and the upload key", () => {
    const prints: string[] = links[0].target.sha256_cert_fingerprints;
    for (const p of prints) expect(p).toMatch(/^([0-9A-F]{2}:){31}[0-9A-F]{2}$/);
    expect(new Set(prints).size).toBe(prints.length);
    // The key Google Play signs the installed app with (Play Console → Protected with Play → App signing); without it a
    // browser bar shows.
    expect(prints).toContain("9D:B6:14:72:E6:03:BA:11:35:E2:7E:48:D5:E2:60:9E:E5:B7:07:8F:B4:D4:7D:6F:B2:2A:74:D4:A4:FB:5A:83");
    // The upload key (the package from PWABuilder, 18 December 2026), for a build installed outside Google Play.
    expect(prints).toContain("C9:80:AD:80:B2:E9:6A:63:2B:8E:41:E7:28:32:01:4A:5B:C5:21:D8:5D:B4:4A:FA:10:6A:E5:1F:1D:D2:7F:A5");
  });
});

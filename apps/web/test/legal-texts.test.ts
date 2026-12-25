import { readFileSync, readdirSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { ACCOUNTS, APPLE_SIGN_IN } from "../src/config/site";
import { TEACHER } from "../src/config/about";

// The privacy page, the terms, the About page and the support window say what the site does now
// (CLAUDE.md: keep the privacy page in step with what is measured or stored). Each check holds in all nine languages.

const dir = new URL("../src/i18n/", import.meta.url);
const locales = readdirSync(dir).filter((f) => f.endsWith(".json")).map((f) => f.replace(/\.json$/, ""));
const ui = (code: string) => JSON.parse(readFileSync(new URL(`${code}.json`, dir), "utf8"));
/** The Nahwi's name as each language writes it. */
const NAHWI = /The Nahwi|النَّحْوِيّ/;

describe("the legal and About texts are in step with the site", () => {
  it("has all nine languages", () => {
    expect(locales.sort()).toEqual(["ar", "en", "fa", "fr", "id", "nl", "ru", "tr", "ur"]);
  });

  it.each(locales)("%s: Apple gives the name to The Nahwi's own iPhone app too, not only to The Mantiqi's", (code) => {
    expect(ui(code).privacy.accountApple).toMatch(NAHWI);
  });

  it.each(locales)("%s: the terms name every way to sign in", (code) => {
    const accounts = ui(code).legal.terms.sections[1][1] as string;
    expect(accounts).toContain("Google");
    if (APPLE_SIGN_IN) expect(accounts).toContain("Apple");
  });

  it.each(locales)("%s: the About page does not say progress stays on this device alone while accounts are on", (code) => {
    // The English says so with "only"; each translation is checked against its own word for it.
    const only: Record<string, RegExp> = {
      en: /only/, nl: /alleen/, ar: /فَقَط/, ur: /صرف/, fa: /فقط/, tr: /yalnızca/, id: /hanya/, ru: /только/, fr: /que sur/,
    };
    if (ACCOUNTS) expect(ui(code).about.textBody).not.toMatch(only[code]);
  });

  it("the support window claims no teacher while the About page names none", () => {
    if (TEACHER) return;
    expect(ui("en").support.body).not.toMatch(/with a teacher who/);
  });
});

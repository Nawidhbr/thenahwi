import { describe, expect, it } from "vitest";
import { isolateApostrophes, rtlLatin } from "../src/lib/rtl-latin";

// Latin names on right-to-left pages (src/lib/rtl-latin.ts, run by src/middleware.ts for ar, ur and fa).
const LRM = "‎";
describe("apostrophes at the edge of a Latin name", () => {
  it("tie a final or first apostrophe to its name", () => {
    expect(isolateApostrophes("Nuzhat al-alibba'")).toBe(`Nuzhat al-alibba'${LRM}`);
    expect(isolateApostrophes("'Izzi")).toBe(`${LRM}'Izzi`);
    expect(isolateApostrophes("Harf al-ha', 12")).toBe(`Harf al-ha'${LRM}, 12`);
  });
  it("leave apostrophes inside a word or a name alone", () => {
    expect(isolateApostrophes("Bughyat al-wu'at")).toBe("Bughyat al-wu'at");
    expect(isolateApostrophes("Abu l-'Ala")).toBe("Abu l-'Ala");
    expect(isolateApostrophes(`al-alibba'${LRM}`)).toBe(`al-alibba'${LRM}`);
  });
  it("change only the text between tags", () => {
    const html = `<a href="/x" data-q="nuzhat al-alibba'" title="al-alibba'">Nuzhat al-alibba'</a><script type="application/ld+json">{"name":"al-alibba'"}</script><style>q::after{content:"'"}</style>`;
    expect(rtlLatin(html)).toBe(html.replace(">Nuzhat al-alibba'<", `>Nuzhat al-alibba'${LRM}<`));
  });
  it("leave the head alone (the title counts its characters)", () => {
    const page = `<html><head><title>Nuzhat al-alibba'</title></head><body><h1>Nuzhat al-alibba'</h1></body></html>`;
    expect(rtlLatin(page)).toBe(page.replace("<h1>Nuzhat al-alibba'<", `<h1>Nuzhat al-alibba'${LRM}<`));
  });
});

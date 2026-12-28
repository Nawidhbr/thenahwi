import { readFileSync } from "node:fs";
import vm from "node:vm";
import { describe, expect, it } from "vitest";

// The search compares a word that is no name as it was typed by its sound (scripts/highlight.js, used by search.js).
type Hl = { sound: (w: string) => string; near: (a: string, b: string) => boolean };
const window = {} as { __hl: Hl };
vm.runInNewContext(readFileSync(new URL("../src/scripts/highlight.js", import.meta.url), "utf8"), { window });
const { sound, near } = window.__hl;

describe("the sound of a word in the search", () => {
  it("is the same for the spellings readers use", () => {
    for (const [typed, ours] of [
      ["mansoob", "manṣūb"], ["mafool", "mafʿūl"], ["haal", "ḥāl"], ["idhafa", "iḍāfa"], ["i3rab", "iʿrāb"], ["tamyeez", "tamyīz"],
      ["alfiyah", "alfiyya"], ["ajurrumiyyah", "ājurrūmiyya"], ["kafiyah", "kāfiya"], ["sibawaih", "Sībawayh"], ["sibaveyh", "Sībawayh"],
      ["mubteda", "mubtadaʾ"], ["dharf", "ẓarf"], ["tasreef", "taṣrīf"],
    ]) expect(sound(typed), typed).toBe(sound(ours));
  });
  it("keeps apart the words that differ in more than spelling", () => {
    for (const [a, b] of [["naʿt", "ḥāl"], ["fāʿil", "fiʿl"], ["mubtadaʾ", "khabar"], ["rafʿ", "jarr"], ["badal", "ʿadl"]]) expect(sound(a), `${a} ${b}`).not.toBe(sound(b));
  });
  it("lets one letter differ in a long word, not two", () => {
    expect(near(sound("ajrumiya"), sound("ājurrūmiyya"))).toBe(true);
    expect(near("mubtada", "mubtadi")).toBe(true);
    expect(near("mubtada", "mutbada")).toBe(false);
    expect(near("khabar", "kabir")).toBe(false);
  });
});

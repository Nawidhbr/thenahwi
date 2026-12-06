import { describe, expect, it } from "vitest";
import { getLibrary, LibraryBook } from "@nahwi/content";
import { KB_BOOKS } from "../src/lib/kb";
import { SCIENCE_ORDER } from "../src/lib/sciences";
import { derivedSciences, workSciences } from "../src/lib/work-sciences";

// The sciences of a work (lib/work-sciences.ts), shown as tags in the library and on scholar pages: only from the data,
// never guessed. First the work's own `sciences` in background/library.json, then the handbooks, the study paths and
// the work it is on.
const en = getLibrary();
const known = new Set([...en.map((b) => b.id), ...KB_BOOKS.map((b) => b.id)]);

describe("the sciences of a work", () => {
  it("takes a library work's own sciences first, in the tables' order", () => {
    expect(workSciences("kitab-sibawayh")).toEqual(["nahw", "sarf"]);
    expect(workSciences("tasrif-mazini")).toEqual(["sarf"]);
    expect(workSciences("mughni-al-labib")).toEqual(["nahw"]);
    expect(workSciences("khasais")).toEqual(["nahw", "lugha"]);
    expect(workSciences("miftah-al-ulum")).toEqual(["nahw", "sarf", "balagha"]);
    for (const b of en.filter((x) => x.sciences.length)) expect(workSciences(b.id), b.id).toEqual(SCIENCE_ORDER.filter((s) => b.sciences.includes(s)));
  });
  it("takes a handbook's own sciences", () => {
    expect(workSciences("alfiyya")).toEqual(["nahw", "sarf"]);
    expect(workSciences("kafiya")).toEqual(["nahw"]);
  });
  it("still has its fallbacks: the lane a work is read in, and the work a commentary is on, through its chain", () => {
    expect(derivedSciences("bina")).toEqual(["sarf"]);
    expect(derivedSciences("sharh-ibn-aqil")).toEqual(["nahw", "sarf"]);
    expect(derivedSciences("hashiyat-al-sabban")).toEqual(workSciences("sharh-al-ushmuni"));
  });
  it("gives every work a science, except the ṭabaqāt, which the site does not tag", () => {
    for (const b of en) {
      if (b.kind === "biography") expect(workSciences(b.id), b.id).toEqual([]);
      else expect(b.sciences.length, b.id).toBeGreaterThan(0);
    }
  });
  it("agrees with the study paths and with the work a commentary is on", () => {
    for (const b of en.filter((x) => x.sciences.length)) {
      // A commentary or gloss treats what its text treats, or a part of it.
      if (b.on && known.has(b.on)) for (const s of b.sciences) expect(workSciences(b.on), `${b.id} on ${b.on}`).toContain(s);
      // A book read on a study path has the science of its lane.
      else for (const s of derivedSciences(b.id)) expect(b.sciences, b.id).toContain(s);
    }
  });
  it("knows the site's sciences in the library's schema, and nothing else", () => {
    const work = { id: "x", title: "x", arabic: "x", author: "x", century: 10, kind: "treatise", summary: "x", sources: [{ title: "x", url: "https://example.org/" }] };
    for (const s of SCIENCE_ORDER) expect(LibraryBook.safeParse({ ...work, sciences: [s] }).success, s).toBe(true);
    expect(LibraryBook.safeParse({ ...work, sciences: ["mantiq"] }).success).toBe(false);
    expect(LibraryBook.safeParse({ ...work, sciences: ["nahw", "nahw"] }).success).toBe(false);
    expect(LibraryBook.parse(work).sciences).toEqual([]);
  });
  it("takes the sciences from the English in every language: the translations hold none", () => {
    for (const code of ["nl", "ar", "ur", "fa", "tr", "id", "ru", "fr"]) {
      const lib = getLibrary(code);
      en.forEach((b, i) => expect(lib[i].sciences, `${code} ${b.id}`).toEqual(b.sciences));
    }
  });
});

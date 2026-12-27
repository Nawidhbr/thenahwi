import { describe, expect, it } from "vitest";
import { levelNumber, needsOn, pathBooks, pathLevel, primerHasText, primerUnfinished, primers, subOf, trackSteps } from "../src/lib/course";
import { t } from "../src/i18n";
import { INTRODUCTION, MADRASAS, levelCourses } from "../src/config/madrasas";

// A book's level as its madrasa path counts it (lib/course.ts pathLevel); a level that holds several books is shown as
// 1a, 1b (levelNumber). Al-Mabādiʾ is level 0, the introduction before and outside the three paths.
describe("the level a page names", () => {
  it("names al-Mabādiʾ the introduction, on no path", () => {
    expect(pathLevel(t("en"), "mabadi")).toBe("Introduction");
  });
  it("names the first books of the paths level 1", () => {
    expect(pathLevel(t("en"), "mizan")).toBe("Indian path · level 1a");
    expect(pathLevel(t("en"), "amthila")).toBe("Ottoman path · level 1a");
    expect(pathLevel(t("en"), "ajurrumiyya")).toBe("North-African path · level 1");
    expect(pathLevel(t("en"), "hidaya")).toBe("Indian path · level 2");
  });
  it("leaves a book alone on its level without a letter", () => {
    expect(subOf("mabadi", "indian")).toBeUndefined();
  });
  it("numbers the books of a level with several books 1a, 1b", () => {
    expect(levelNumber(t("en"), 1, 0)).toBe("1a");
    expect(levelNumber(t("en"), 1, 1)).toBe("1b");
    expect(levelNumber(t("en"), 2)).toBe("2");
  });
});

// The two lanes of a level (curriculum.json, lib/course.ts needsOn): ṣarf and naḥw are read side by side, each book
// after the one before it in its lane; the first book of a lane needs the whole level before; levels still only in
// preparation are skipped; a book in preparation counts for nothing.
describe("the lanes of a level", () => {
  const levels = [
    { n: 1, lanes: [{ subject: "sarf" as const, items: [{ id: "s1", kind: "primer" as const }, { id: "s2", kind: "primer" as const }] }, { subject: "nahw" as const, items: [{ id: "soon1", kind: "soon" as const }, { id: "n1", kind: "primer" as const }] }] },
    { n: 2, lanes: [{ subject: "nahw" as const, items: [{ id: "soon2", kind: "soon" as const }] }] },
    { n: 3, lanes: [{ subject: "sarf" as const, items: [{ id: "s3", kind: "primer" as const }] }, { subject: "nahw" as const, items: [{ id: "n2", kind: "primer" as const }] }] },
  ];
  it("opens the first book of each lane of level 1 after the introduction, al-Mabādiʾ", () => {
    expect(needsOn(levels, "s1")).toEqual({ d: 1, a: ["terms"] });
    expect(needsOn(levels, "n1")).toEqual({ d: 1, a: ["terms"] });
  });
  it("opens a later book of a lane after the one before it in the same lane", () => {
    expect(needsOn(levels, "s2")).toEqual({ d: 1, a: ["s1"] });
  });
  it("skips a level only in preparation and asks for every course of the last level that has some", () => {
    expect(needsOn(levels, "s3")).toEqual({ d: 3, a: ["s1", "s2", "n1"] });
    expect(needsOn(levels, "n2")).toEqual({ d: 3, a: ["s1", "s2", "n1"] });
  });
  it("goes back to the introduction over levels only in preparation", () => {
    const later = [{ n: 1, lanes: [{ subject: "sarf" as const, items: [{ id: "soon1", kind: "soon" as const }] }] }, ...levels.slice(2).map((l) => ({ ...l, n: 2 }))];
    expect(needsOn(later, "s3")).toEqual({ d: 2, a: ["terms"] });
  });
  it("knows no book that is not on the path, al-Mabādiʾ included", () => {
    expect(needsOn(levels, "mabadi")).toBeNull();
    expect(needsOn(levels, "x")).toBeNull();
  });
});

// The course as it is (curriculum.json): al-Mabādiʾ before and outside the paths, the paths numbered from 1, and every
// first book of a lane on level 1 opening straight after al-Mabādiʾ.
describe("the introduction and the paths", () => {
  it("are level 0 and levels 1, 2, 3 …", () => {
    expect(INTRODUCTION.n).toBe(0);
    for (const m of MADRASAS) expect(m.levels.map((l) => l.n)).toEqual(m.levels.map((_, i) => i + 1));
  });
  it("put al-Mabādiʾ on no path", () => {
    for (const m of MADRASAS) for (const l of m.levels) expect(levelCourses(l).map((c) => c.id)).not.toContain("mabadi");
    expect(trackSteps().map((k) => k.id)).not.toContain("mabadi");
  });
  it("open every path's level 1 after al-Mabādiʾ alone", () => {
    const steps = new Map(trackSteps().map((k) => [k.id, k]));
    for (const m of MADRASAS) {
      const lv = m.levels[0];
      for (const lane of lv.lanes ?? []) {
        const first = lane.items.find((i) => i.kind !== "soon");
        if (!first) continue;
        const k = steps.get(first.id)!;
        expect((k.ap?.[m.id] ?? k.a), `${m.id} ${first.id}`).toEqual(["terms"]);
        expect(k.d).toBe(1);
      }
    }
  });
  it("walk a path from al-Mabādiʾ, level 0", () => {
    for (const m of MADRASAS) {
      const books = pathBooks(m.id);
      expect(books[0]).toMatchObject({ id: "mabadi", level: 0 });
      expect(books.slice(1).every((b) => b.level >= 1)).toBe(true);
    }
  });
});

// Every book a lane names that is not a course yet is shown "in preparation" by its name in madrasa.soonBooks.
describe("the books in preparation", () => {
  it("all have a name to show", () => {
    const names = t("en").madrasa.soonBooks as Record<string, { title: string }>;
    const soon = MADRASAS.flatMap((m) => m.levels.flatMap((l) => (l.lanes ?? []).flatMap((x) => x.items.filter((i) => i.kind === "soon").map((i) => i.id))));
    expect(soon.filter((id) => !names[id]?.title)).toEqual([]);
  });
});

// A book put on the site in stages (a primer's `soon`, al-Kāfiya from 19 to 27 December 2026, the Alfiyya and al-Shāfiya from 20 to 27 December, Sharḥ Jāmī too; none is now):
// its parts still in preparation come after its parts, under ids of their own, and while there are any it offers no exam and no certificate.
describe("a book in stages", () => {
  it("names its parts in preparation apart from its parts", () => {
    for (const p of primers()) {
      const ids = [...p.parts.map((x) => x.id), ...p.soon.map((x) => x.id)];
      expect(new Set(ids).size).toBe(ids.length);
    }
  });
  it("is unfinished while it has parts in preparation, and only then", () => {
    for (const p of primers()) expect(primerUnfinished(p.id)).toBe(p.soon.length > 0);
    expect(primerUnfinished("kafiya")).toBe(false);
    expect(primerUnfinished("alfiyya")).toBe(false);
    expect(primerUnfinished("shafiya")).toBe(false);
    expect(primerUnfinished("jami")).toBe(false);
    expect(primerUnfinished("hidaya")).toBe(false);
  });
  // Level 3 numbers its courses across both lanes, ṣarf first: al-Shāfiya, al-Kāfiya, Sharḥ Jāmī on the Indian path.
  it("stands on level 3 of the Indian and Ottoman paths, after al-Shāfiya's ṣarf on the Indian path", () => {
    expect(pathLevel(t("en"), "kafiya")).toBe("Indian path · level 3b · Ottoman path · level 3a");
    expect(pathLevel(t("en"), "jami")).toBe("Indian path · level 3c · Ottoman path · level 3b");
    expect(pathLevel(t("en"), "shafiya")).toBe("Indian path · level 3a");
  });
  // Sharḥ Jāmī is quoted, not given whole (textEdition.selection, docs/content.md): every lesson quotes it, and it has no text page.
  it("Sharḥ Jāmī quotes its print in every lesson", () => {
    const j = primers().find((p) => p.id === "jami")!;
    expect(j.textEdition?.selection).toBe(true);
    expect(primerHasText(j)).toBe(false);
    expect(j.parts.flatMap((x) => x.lessons).every((l) => l.text.length > 0)).toBe(true);
  });
  it("puts the Alfiyya on level 3 of the North-African path", () => {
    expect(pathLevel(t("en"), "alfiyya")).toBe("North-African path · level 3");
  });
});

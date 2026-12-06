import { getCurriculum, getPrimers, getTracks } from "@nahwi/content";

/**
 * The study portal's course (packages/content/curriculum.json, validated): first the introduction, level 0, al-Mabādiʾ
 * read for both sciences before and outside every path (`INTRODUCTION`); then the three madrasa paths, chosen by the
 * reader at any time, following the madrasa curricula described in the knowledge base (/curricula/). Each path's levels
 * are numbered from 1; this module sorts each level into two lanes side by side, ṣarf and naḥw (`lanes`), each with its
 * books in reading order: a primer course (packages/content/primers/), a book read lesson by lesson (commentaries/), or a
 * book still in preparation (its name in `madrasa.soonBooks` of the UI dictionaries). `primers` and `books` list the
 * courses of the level that exist, lane by lane. A path's level 1 opens when the introduction is passed, a later level
 * when every course of the level before it in the same path is passed; inside a level each lane is read in order
 * (lib/course.ts needsOn); a book shared by two paths counts in both.
 */
export type MadrasaId = "indian" | "ottoman" | "north-african";
export type Subject = "sarf" | "nahw";
export type Stage = "introduction" | "beginner" | "intermediate" | "advanced";

export interface LaneItem {
  id: string;
  /** "primer", "book" (read lesson by lesson) or "soon" (in preparation). */
  kind: "primer" | "book" | "soon";
}
export interface Lane {
  subject: Subject;
  items: LaneItem[];
}

export interface MadrasaLevel {
  /** 0 for the introduction (al-Mabādiʾ), 1, 2, 3 … for the levels of a path. */
  n: number;
  stage?: Stage;
  /** The introduction: al-Mabādiʾ's terms (only INTRODUCTION has it). */
  terms?: true;
  primers?: string[];
  books?: string[];
  /** The older form: a level only in preparation, by the name of its book. */
  soon?: string;
  /** Ṣarf first, as in the madrasa, then naḥw; a lane without books is left out. */
  lanes?: Lane[];
}

export interface Madrasa {
  id: MadrasaId;
  /** The traditions the path stands for (names in `madrasa.traditions` of the UI dictionaries). */
  traditions: string[];
  /** The photo of its card (config/photos.ts), from the region of the path. */
  photo: string;
  levels: MadrasaLevel[];
}

const primerIds = new Set(getPrimers().map((p) => p.id));
const bookIds = new Set(getTracks().map((b) => b.id));
const kindOf = (id: string): LaneItem["kind"] => (primerIds.has(id) ? "primer" : bookIds.has(id) ? "book" : "soon");

/** Level 0, the introduction: al-Mabādiʾ's terms, read for both sciences before and outside every path. */
export const INTRODUCTION: MadrasaLevel & { terms: true } = { n: 0, stage: "introduction", terms: true };

export const MADRASAS: Madrasa[] = getCurriculum().paths.map((p) => ({
  id: p.id,
  traditions: p.traditions,
  photo: p.photo,
  levels: p.levels.map((l) => {
    const level: MadrasaLevel = { n: l.n };
    if (l.stage) level.stage = l.stage;
    const lanes: Lane[] = (["sarf", "nahw"] as const)
      .map((subject) => ({ subject, items: (l[subject] ?? []).map((id) => ({ id, kind: kindOf(id) })) }))
      .filter((x) => x.items.length > 0);
    if (lanes.length) level.lanes = lanes;
    const ready = lanes.flatMap((x) => x.items.filter((i) => i.kind !== "soon").map((i) => i.id));
    const primers = ready.filter((b) => primerIds.has(b));
    const read = ready.filter((b) => !primerIds.has(b));
    if (primers.length) level.primers = primers;
    if (read.length) level.books = read;
    if (l.soon && !lanes.length) level.soon = l.soon;
    return level;
  }),
}));

/** The courses of a level that exist, in the order the pages number them (ṣarf lane, then naḥw), with their lane. */
export const levelCourses = (lv: MadrasaLevel): { id: string; subject?: Subject }[] => {
  const laned = (lv.lanes ?? []).flatMap((x) => x.items.filter((i) => i.kind !== "soon").map((i) => ({ id: i.id, subject: x.subject })));
  const inLanes = new Set(laned.map((x) => x.id));
  const loose = [...(lv.primers ?? []), ...(lv.books ?? [])].filter((id) => !inLanes.has(id)).map((id) => ({ id }));
  return [...loose, ...laned];
};

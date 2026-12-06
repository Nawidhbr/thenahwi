import { getLibrary } from "@nahwi/content";
import { MADRASAS, levelCourses } from "../config/madrasas";
import { primers, tracks } from "./course";
import { KB_BOOKS } from "./kb";
import { SCIENCE_ORDER, type Science } from "./sciences";

/**
 * The sciences of a work of the library, for its tags (Atlas: the library as a table, a library book's head, a
 * scholar's works). Only from the data, never guessed: first the work's own `sciences` in the library
 * (background/library.json, set from what the work is); then a handbook's own `sciences` (config/kb-books.json); then
 * the lane a work is read in on the study paths (ṣarf or naḥw, curriculum.json); then the sciences of the work it is on
 * (`on`), through its chain. A ṭabaqāt of the grammarians has none: the site does not tag them.
 */
let lanes: Map<string, Set<Science>> | undefined;
function laneSciences(): Map<string, Set<Science>> {
  if (lanes) return lanes;
  lanes = new Map();
  const libraryOf = (id: string) => primers().find((p) => p.id === id)?.library ?? tracks().find((x) => x.book.id === id)?.book.library ?? id;
  for (const m of MADRASAS)
    for (const lv of m.levels)
      for (const c of levelCourses(lv)) {
        if (!c.subject) continue;
        const lib = libraryOf(c.id);
        if (!lanes.has(lib)) lanes.set(lib, new Set());
        lanes.get(lib)!.add(c.subject);
      }
  return lanes;
}

let library: Map<string, { sciences?: string[]; on?: string }> | undefined;
const libraryWork = (id: string) => (library ??= new Map(getLibrary().map((b) => [b.id, b]))).get(id);

/** Sciences in the order the tables show them (naḥw first), only those the site knows. */
const inOrder = (xs: Iterable<string>): Science[] => {
  const set = new Set<string>(xs);
  return SCIENCE_ORDER.filter((s) => set.has(s));
};

export function workSciences(id: string, depth = 0): Science[] {
  const own = libraryWork(id)?.sciences;
  if (own?.length) return inOrder(own);
  return derivedSciences(id, depth);
}

/**
 * The sciences of a work without its own `sciences` in the library: a handbook's, the lane it is read in, or those of
 * the work it is on (which may have its own). The fallbacks of `workSciences`, and the check of the library's field.
 */
export function derivedSciences(id: string, depth = 0): Science[] {
  const handbook = KB_BOOKS.find((b) => b.id === id);
  if (handbook) return inOrder(handbook.sciences);
  const laned = laneSciences().get(id);
  if (laned?.size) return inOrder(laned);
  const on = libraryWork(id)?.on;
  return on && depth < 6 ? workSciences(on, depth + 1) : [];
}

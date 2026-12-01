import { getLibrary } from "@nahwi/content";
import { MADRASAS, levelCourses } from "../config/madrasas";
import { primers, tracks } from "./course";
import { KB_BOOKS } from "./kb";
import { SCIENCE_ORDER, isScience, type Science } from "./sciences";

/**
 * The sciences of a work of the library, for its tags (Atlas: the library as a table, a library book's head). Only from
 * the data, never guessed: a handbook has its own `sciences` (config/kb-books.json); a work taught in the study portal
 * takes the lane it is read in (ṣarf or naḥw, curriculum.json); a commentary or a gloss takes the sciences of the work
 * it is on (`on`), through its chain. Any other work has none yet (the library has no science per work).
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

export function workSciences(id: string, depth = 0): Science[] {
  const own = (xs: Iterable<string>) => SCIENCE_ORDER.filter((s) => [...xs].includes(s) && isScience(s));
  const handbook = KB_BOOKS.find((b) => b.id === id);
  if (handbook) return own(handbook.sciences);
  const laned = laneSciences().get(id);
  if (laned?.size) return own(laned);
  const on = getLibrary().find((b) => b.id === id)?.on;
  return on && depth < 6 ? workSciences(on, depth + 1) : [];
}

/**
 * The sciences, shown as tags in Arabic in bright colours (Atlas, the owner's rule; components/ScienceTag.astro,
 * `.sci` in styles/atlas/base.css): naḥw blue, ṣarf orange, and any other science in its own clear colour, white text.
 * The Arabic names are data; their name in the reader's language is `sciences` in the UI dictionaries.
 */
export const SCIENCES = {
  nahw: "نَحْو",
  sarf: "صَرْف",
  lugha: "لُغَة",
  balagha: "بَلَاغَة",
} as const;
export type Science = keyof typeof SCIENCES;
/** The order in which a work's sciences are shown: naḥw first, as the tables of the knowledge base read. */
export const SCIENCE_ORDER: Science[] = ["nahw", "sarf", "lugha", "balagha"];
export const isScience = (x: string): x is Science => x in SCIENCES;

/**
 * Latin names on right-to-left pages (ar, ur, fa). The site writes ʿayn and hamza as an apostrophe (lib/plain-latin.ts),
 * and an apostrophe is a neutral character: at the edge of a Latin name inside a right-to-left line it takes the
 * line's direction and shows on the wrong side ("'Nuzhat al-alibba" for "Nuzhat al-alibba'", "Izzi'" for "'Izzi").
 * A left-to-right mark (U+200E, invisible) beside such an apostrophe ties it to its name. Done once for the whole page
 * in src/middleware.ts, so every heading, link, card and table gets it; text inside tags only, never in attributes,
 * scripts or styles. Lists a script builds itself isolate the name (<bdi>, scripts/tabaqat-search.js).
 */
const LRM = "‎";
const PARTS = /(<script\b[\s\S]*?<\/script>|<style\b[\s\S]*?<\/style>|<!--[\s\S]*?-->|<[^>]*>)/i;

/** The text of one text node: an apostrophe that ends or begins a Latin word gets the mark on its outer side. */
export const isolateApostrophes = (text: string) =>
  text.replace(/(?<=[A-Za-z])'(?![A-Za-z\-‎])/g, `'${LRM}`).replace(/(?<![A-Za-z\-‎])'(?=[A-Za-z])/g, `${LRM}'`);

/**
 * A whole page of HTML: only the text between tags in the body changes. The head stays as it is (the title is read by
 * search engines and in the tab, where the mark would only count as one more character).
 */
export function rtlLatin(html: string): string {
  if (!html.includes("'")) return html;
  const at = html.search(/<body[\s>]/i);
  const head = at > 0 ? html.slice(0, at) : "";
  return (
    head +
    html
      .slice(head.length)
      .split(PARTS)
      .map((part, i) => (i % 2 === 1 || !part.includes("'") ? part : isolateApostrophes(part)))
      .join("")
  );
}

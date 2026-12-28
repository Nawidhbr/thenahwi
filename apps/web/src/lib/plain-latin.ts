/**
 * The owner's rule (decisions 2026-11-27): on the site, Latin letters carry no marks that do not belong to the language
 * of the page. The content keeps its scholarly transliteration (ALA-LC: ṣarf, naḥw, iʿrāb, al-Ājurrūmiyya), and what is
 * served shows it plain (sarf, nahw, i'rab, al-Ajurrumiyya): src/middleware.ts passes every page and data file through
 * `plainLatin`, and scripts that write text of their own (parent-news.js, make-og.cjs) do the same. ʿayn and hamza
 * become an apostrophe; a letter with a mark the page's language has (Turkish ş, French é) keeps it. Arabic script is
 * never touched.
 *
 * French has â î û in its own words (âge, île, sûr), but the French translations also write the long vowels of the
 * transliteration with them (wâw, i'râb, Sîbawayh: packages/content/i18n/fr/GLOSSARY.md). So on French pages a word
 * keeps â î û only when it is a French word (`frenchCircumflex`, run after the general pass):
 * - a word is a run of letters joined by apostrophes and hyphens (`&#39;`, as Astro writes the apostrophe, counts as
 *   one); only words holding â î û are looked at, found from the letter outwards, so a page costs one scan;
 * - a French elision at its start (l', d', qu', jusqu', presqu' …) is a word of its own: l'âge, presqu'île;
 * - what is left is transliteration, and loses the marks, when it still holds an apostrophe (ʿayn or hamza: l'i'râb,
 *   ma'mûr) or begins with an Arabic particle and a hyphen (al-Suyûtî, wa-lâ, bi-…);
 * - otherwise each part between hyphens keeps them only if it is French: one of the forms in FRENCH, a word beginning
 *   with a French stem in FRENCH_STEM (connaît-, maîtr-, goût- …) or ending in FRENCH_END (-âtre, -âmes, -îmes,
 *   -ûmes …: théâtre, appelâmes); paraît-il and fût-ce keep theirs. Every other word is plain (Abû, tikrâr, croâ).
 * The list holds the French words of the translations (checked against apps/web/dist/fr) and the common ones that could
 * come; a new French word with â î û that loses its mark is added there. The other French marks (é è ê à ç ô ï ü)
 * are not touched.
 *
 * A page can hold text in another language: the translations of a passage in the other languages under it
 * (components/Translation.astro, `<div class="tr-v" lang="tr">`), the language names of the menus (`<a lang="fr">`,
 * `<option lang="tr">`). A page is therefore served through `plainLatinHtml`, which follows the `lang` attributes: the
 * text and attribute values of an element with `lang` (and of everything inside it) follow that language's rules
 * (`lang="tr"` keeps the Turkish letters, `lang="en"` and `lang="ar"` none), the rest the page's. Data files (JSON,
 * JS) have no `lang` and keep `plainLatin` with the language of their address.
 */

/** The marked Latin letters each language keeps (all others lose their marks); scripts/parent-news.js has a copy. */
export const KEEP: Record<string, string> = {
  tr: "çÇşŞğĞıİöÖüÜ",
  fr: "éÉèÈêÊëËàÀâÂîÎïÏôÔùÙûÛüÜçÇÿŸ",
  nl: "éÉèÈëËïÏöÖüÜ",
};

const LETTER = /[À-ɏḀ-ỿ]/;
const MARKED = /[À-ɏḀ-ỿ]|[A-Za-z][̀-ͯ]+|[ʻʼʾʿʹ]/g;

export function plainLatin(text: string, locale = "en"): string {
  const keep = KEEP[locale] ?? "";
  const out = text.replace(MARKED, (m) => {
    if (m.length === 1 && "ʻʼʾʿ".includes(m)) return "'";
    // The prime that ALA-LC puts between two letters that are not one sound (musʹhab): plain letters go without it.
    if (m === "ʹ") return "";
    if (keep.includes(m)) return m;
    if (m === "ı") return "i";
    if (LETTER.test(m[0]) && m.length === 1) {
      const base = m.normalize("NFD").replace(/[̀-ͯ]/g, "");
      return /^[A-Za-z]$/.test(base) ? base : m; // æ, ø, ß and the like have no plain base: left as they are
    }
    return m[0]; // a letter followed by combining marks
  });
  return locale === "fr" ? frenchCircumflex(out) : out;
}

/** French words with â î û, as written (lower case). Stems and endings below cover the rest of their families. */
const FRENCH = new Set(
  `âge âges âgé âgée âgés âgées âme âne ânes ânesse âcre âpre âpres âprement âpreté
  bâti bâtie bâtis bâties bâtir bâtit bâtît bâtissent bâtissait bâtissaient bâtira bâtisseur bâtisseurs
  bâton bâtons bâiller bâillement bâillon câble câbles châle châles châtain châtaine châsse châssis
  châtier châtie châtié châtiée châtiés châtiées châtient châtiât châtiment châtiments crâne crânes débâcle
  dégât dégâts appât appâts fâcher fâché fâchée fâchés fâcheux fâcheuse fâcheuses gâcher gâché gâchée gâchis
  gâte gâtent gâter gâté gâtée gâtés gâtait gâterait grâce grâces disgrâce infâme idolâtrie
  hâte hâtes hâter hâté hâtée hâtés hâtant hâtif hâtive hâtives hâtivement
  lâche lâches lâcher lâché lâchée lâchent lâcheté lâchement relâche relâcher relâché relâchée relâchés relâchées relâchement
  mâle mâles mâcher mâché mâchée mâchoire mâchoires pâle pâles pâlir pâlit pâleur pâte pâtes pâté pâtés
  pâtisserie pâtre pâture pâtures pâturage pâturages pâturé pâturer pâtir pâtit pâtissent pâques
  tâche tâches tâcher tâché tâchent tâchons tâchez tâchait tâter tâte tâté tâtonner tâtonnement tâtonnements
  allât donnât parlât trouvât restât semblât portât passât laissât montrât appelât arrivât entrât tombât gardât
  aimât cessât manquât pensât changeât jugeât commençât plaçât redressât
  île îles îlot îlots aîné aînée aînés aînées aînesse abîme abîmes abîmé abîmée abîmer dîne dîner dîners dîné
  dînent dînait gîte faîte
  fît dît prît mît vît vînt tînt devînt parvînt obtînt retînt revînt advînt survînt contînt maintînt soutînt
  appartînt convînt apprît comprît reprît surprît permît promît remît soumît admît écrivît décrivît conduisît
  construisît produisît réduisît traduisît introduisît dormît partît sortît servît sentît suivît finît choisît
  réussît unît réunît établît saisît agît rendît perdît répondît entendît attendît naquît vainquît craignît
  joignît atteignît satisfît redît interdît prédît rît sourît suffît
  sûr sûre sûrs sûres sûrement sûreté dû dûment indûment assidûment continûment crûment crû crûs mûr mûre mûrs
  mûres mûri mûrie mûris mûries mûrir mûrit mûrissent mûrissait mûrement mûrier août fût fûts affût affûter
  eût dût pût sût plût déplût lût crût bût tût parût apparût comparût disparût reparût connût reconnût valût
  fallût voulût reçût conçût aperçût déçût mourût courût vécût survécût résolût émût piqûre piqûres soûl soûle`.split(/\s+/),
);
/** French stems: a word beginning with one of them is French (connaître, maîtrise, goûter, brûlure …). */
const FRENCH_STEM =
  /^(?:(?:re|mé)?connaît|(?:ap|dis|re|com|trans)?paraît|(?:re)?naît|(?:re)?paît|(?:dé|com)?plaît|(?:ac|dé|sur|re)?croît|(?:contre)?maîtr|traîtr|(?:en|dé)?chaîn|(?:en)?traîn|(?:ra)?fraîch|abîm|(?:dé|ra)?goût|coût|voût|croût|flût|brûl|(?:em)?bûch|jeûn|blâm|épîtr|huîtr|théâtr|plâtr|gâteau|château|râteau|bâtiment)/;
/** French endings: -âtre (théâtre, acariâtre) and the passé simple (appelâmes, fîmes, eûmes, fûtes). */
const FRENCH_END = /(?:âtres?|âmes|âtes|îmes|îtes|ûmes|ûtes)$/;

const CIRC = /[âîûÂÎÛ]/;
const CIRC_ALL = /[âîûÂÎÛ]/g;
const PLAIN: Record<string, string> = { â: "a", î: "i", û: "u", Â: "A", Î: "I", Û: "U" };
const WORD_CHAR = /[A-Za-zÀ-ɏḀ-ỿ'’-]/;
const APOS = "&#39;";
const ELISION = /^(?:[cdjlmnst]|qu|jusqu|lorsqu|puisqu|quoiqu|presqu)'/i;
const PARTICLE = /^(?:al|wa|wal|bi|bil|li|lil|fa|fal|ka|la|sa)-/i;
const PART = /[A-Za-zÀ-ɏḀ-ỿ]+/g;

const plainCirc = (w: string) => w.replace(CIRC_ALL, (c) => PLAIN[c]);
const isFrench = (w: string) => {
  const l = w.toLowerCase();
  return FRENCH.has(l) || FRENCH_STEM.test(l) || FRENCH_END.test(l);
};

function frenchWord(word: string): string {
  const core = word
    .replace(/&#39;|’/g, "'")
    .replace(/^['-]+|['-]+$/g, "")
    .replace(ELISION, "");
  if (core.includes("'") || PARTICLE.test(core)) return plainCirc(word);
  return word.replace(PART, (p) => (CIRC.test(p) && !isFrench(p) ? plainCirc(p) : p));
}

function frenchCircumflex(text: string): string {
  if (!CIRC.test(text)) return text;
  const find = new RegExp(CIRC_ALL.source, "g");
  let out = "";
  let last = 0;
  for (let m = find.exec(text); m; m = find.exec(text)) {
    let s = m.index;
    let e = s + 1;
    for (;;) {
      if (s > last && WORD_CHAR.test(text[s - 1])) s--;
      else if (s - 5 >= last && text.startsWith(APOS, s - 5)) s -= 5;
      else break;
    }
    for (;;) {
      if (e < text.length && WORD_CHAR.test(text[e])) e++;
      else if (text.startsWith(APOS, e)) e += 5;
      else break;
    }
    out += text.slice(last, s) + frenchWord(text.slice(s, e));
    last = find.lastIndex = e;
  }
  return out + text.slice(last);
}

/** The rules a language follows: its own when it keeps letters, otherwise English's (no marks kept). */
const RULES = new Map<string, string>();
const rulesOf = (lang: string) => {
  let r = RULES.get(lang);
  if (r === undefined) {
    const code = lang.trim().toLowerCase().split(/[-_]/)[0];
    r = code in KEEP ? code : "en";
    if (RULES.size < 100) RULES.set(lang, r);
  }
  return r;
};
/** Elements that never have content, so never open a scope (a `/>` at the end of a tag closes it too: SVG). */
const VOID = new Set(["area", "base", "br", "col", "embed", "hr", "img", "input", "keygen", "link", "meta", "param", "source", "track", "wbr"]);
/** Elements that a second one of the same name closes (`<p>a<p>b`). */
const SIBLING = new Set(["p", "li", "option", "dt", "dd", "tr", "td", "th"]);
/** A comment, a doctype, or a start or end tag: (1) the slash of an end tag, (2) the name, (3) the attributes. */
const TAG = /<(?:!--[\s\S]*?(?:-->|$)|[!?][^>]*>?|(\/?)([A-Za-z][A-Za-z0-9:-]*)([^>"']*(?:(?:"[^"]*"|'[^']*')[^>"']*)*)>)/g;
const SELF_CLOSED = /(?:^|[\s"'])\/$/;
const ATTR = /([^\s"'>/=]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>`]+)))?/g;
/** Where the text of a script or style element ends. */
const RAW_END: Record<string, RegExp> = { script: /<\/script/gi, style: /<\/style/gi };

/** The value of the `lang` attribute among a tag's attributes (not hreflang, data-tr-lang …), or undefined. */
function langOf(attrs: string): string | undefined {
  ATTR.lastIndex = 0;
  for (let a = ATTR.exec(attrs); a; a = ATTR.exec(attrs)) {
    const name = a[1].toLowerCase();
    if (name === "lang" || name === "xml:lang") return a[2] ?? a[3] ?? a[4] ?? "";
  }
  return undefined;
}

/** A letter that some language keeps: where there is none, all languages' rules give the same. */
const ANY_KEEP = new RegExp(`[${[...new Set(Object.values(KEEP).join(""))].join("")}]`);

/**
 * `plainLatin` for a page: each stretch of the page follows the language it is in. An element with a `lang` attribute
 * (its own attribute values included) and everything inside it follow that language; the rest follows `locale`, the
 * language of the address. Scripts and styles follow `locale`, as before.
 *
 * It must stay fast (it runs on every page of the build). Outside the elements whose language has other rules than the
 * page's, it only looks for the next `lang` attribute (skipping comments, scripts and styles); `<html lang="fr">` on a
 * French page, or `<span lang="ar">` on an English one, change nothing and are passed over. Inside such an element it
 * walks the tags with a stack until the element's end tag: an end tag of an element around it, or a sibling that closes
 * it (`<li>` after `<li lang="tr">`), closes it too. Stretches with the same rules are passed to `plainLatin` together,
 * so a page in one language costs one call, as before.
 */
export function plainLatinHtml(html: string, locale = "en"): string {
  const page = rulesOf(locale);
  let out = "";
  let from = 0;
  let rule = page;
  /** From `at` on, the text follows `next`. */
  const switchTo = (at: number, next: string) => {
    if (next === rule) return;
    if (at > from) out += plainLatin(html.slice(from, at), rule);
    from = at;
    rule = next;
  };
  const tagAt = new RegExp(TAG.source, "y");
  const tag = new RegExp(TAG.source, "g");
  const rawEnd = (name: string, at: number) => {
    const end = RAW_END[name];
    end.lastIndex = at;
    return end.exec(html)?.index ?? html.length;
  };

  /** The switches inside the element being walked: from `at` on, the text follows `rule`. */
  const marks: { at: number; rule: string }[] = [];
  const switchAt = (at: number, next: string) => marks.push({ at, rule: next });
  /** Walks an element whose rules differ from the page's, from the end of its start tag; returns where it ends. */
  const scope = (name: string, own: string, at: number): number => {
    const names = [name];
    const rules = [own];
    tag.lastIndex = at;
    for (let m = tag.exec(html); m; m = tag.exec(html)) {
      if (!m[2]) continue; // a comment or a doctype
      const n = m[2].toLowerCase();
      if (m[1]) {
        const i = names.lastIndexOf(n);
        if (i < 0) {
          if (VOID.has(n) || n === "p") continue; // a stray </br> or </p>
          return m.index; // the end tag of an element around it
        }
        names.length = rules.length = i;
        if (!i) return tag.lastIndex;
        switchAt(tag.lastIndex, rules[i - 1]);
        continue;
      }
      if (SIBLING.has(n) && names[names.length - 1] === n) {
        names.pop();
        rules.pop();
        if (!names.length) return m.index;
      }
      const attrs = m[3];
      const lang = attrs.includes("lang") ? langOf(attrs) : undefined;
      const r = lang === undefined ? rules[rules.length - 1] : rulesOf(lang);
      switchAt(m.index, r);
      if (n in RAW_END) {
        const end = rawEnd(n, tag.lastIndex);
        switchAt(tag.lastIndex, page);
        switchAt(end, rules[rules.length - 1]);
        const close = html.indexOf(">", end);
        tag.lastIndex = close < 0 ? html.length : close + 1; // past its end tag
      } else if (VOID.has(n) || SELF_CLOSED.test(attrs)) {
        switchAt(tag.lastIndex, rules[rules.length - 1]);
      } else {
        names.push(n);
        rules.push(r);
      }
    }
    return html.length;
  };

  // Between such elements only `lang=` is looked for (indexOf is fast), outside comments, scripts and styles.
  let skipFrom = -1; // the next comment, script or style, and where it ends
  let skipTo = -1;
  /** The next start tag `<name` (not `<scripts`). */
  const startTag = (name: string, at: number) => {
    for (let i = html.indexOf(name, at); i >= 0; i = html.indexOf(name, i + 1)) {
      const c = html.charCodeAt(i + name.length);
      if (c === 62 || c === 32 || c === 47 || c === 10 || c === 9 || c === 13) return i; // > space / newline tab CR
    }
    return -1;
  };
  // The next comment, script and style from where the search is (each searched again only once it is passed).
  let c = -2;
  let sc = -2;
  let st = -2;
  const nextSkip = (at: number) => {
    if (c !== -1 && c < at) c = html.indexOf("<!--", at);
    if (sc !== -1 && sc < at) sc = startTag("<script", at);
    if (st !== -1 && st < at) st = startTag("<style", at);
    skipFrom = Math.min(c < 0 ? Infinity : c, sc < 0 ? Infinity : sc, st < 0 ? Infinity : st);
    if (skipFrom === Infinity) return void (skipFrom = skipTo = html.length + 1);
    if (skipFrom === c) {
      const e = html.indexOf("-->", c + 4);
      skipTo = e < 0 ? html.length : e + 3;
    } else skipTo = rawEnd(skipFrom === sc ? "script" : "style", skipFrom + 6);
  };
  nextSkip(0);
  for (let at = html.indexOf("lang=", 0); at >= 0; at = html.indexOf("lang=", at)) {
    if (at >= skipFrom) {
      if (at < skipTo) {
        at = skipTo;
        nextSkip(skipTo);
        continue;
      }
      nextSkip(skipTo);
      continue;
    }
    const before = html.charCodeAt(at - 1);
    const xml = before === 58 && html.startsWith("xml:", at - 4); // xml:lang
    if (!xml && before !== 32 && before !== 10 && before !== 9 && before !== 13) {
      at += 5;
      continue;
    }
    // A lang attribute: of the start tag it stands in?
    const lt = html.lastIndexOf("<", at);
    tagAt.lastIndex = lt;
    const m = lt < 0 ? null : tagAt.exec(html);
    if (!m || !m[2] || m[1] || tagAt.lastIndex <= at) {
      at += 5;
      continue;
    }
    at = tagAt.lastIndex;
    const lang = langOf(m[3]);
    if (lang === undefined) continue;
    const own = rulesOf(lang);
    if (own === page) continue;
    const n = m[2].toLowerCase();
    marks.length = 0;
    let end: number;
    if (n in RAW_END) {
      switchAt(lt, own);
      switchAt(tagAt.lastIndex, page);
      end = rawEnd(n, tagAt.lastIndex);
    } else if (VOID.has(n) || SELF_CLOSED.test(m[3])) {
      switchAt(lt, own);
      end = tagAt.lastIndex;
    } else {
      switchAt(lt, own);
      end = scope(n, own, tagAt.lastIndex);
    }
    at = end;
    if (at > skipFrom) nextSkip(at);
    // Most such elements are Arabic (<span lang="ar"> on a French page): with no letter that any language keeps, every
    // language's rules give the same, and the element stays in the page's stretch.
    if (!ANY_KEEP.test(html.slice(lt, end))) continue;
    for (const x of marks) switchTo(x.at, x.rule);
    switchTo(end, page);
  }
  return out + plainLatin(html.slice(from), rule);
}

import { describe, expect, it } from "vitest";
import { gloss } from "../src/lib/gloss";

// The word pop-ups (src/lib/gloss.ts): technical words are marked once per text; the phrases of a glossary's
// `ignore` list contain a pop-up form but are left unmarked.
describe("word pop-ups", () => {
  it("mark a technical word with its pop-up", () => {
    expect(gloss("The fāʿil is marfūʿ.", "en")).toContain('data-g="fail"');
  });
  it("leave a phrase of the ignore list unmarked", () => {
    // In “ism al-fāʿil” the word fāʿil names the participle, not the doer of the sentence.
    expect(gloss("The ism al-fāʿil of naṣara is nāṣir.", "en")).not.toContain('data-g="fail"');
  });
  it("mark a concept only once per text", () => {
    const html = gloss("The mubtadaʾ and again the mubtadaʾ.", "en");
    expect(html.match(/data-g="mubtada"/g)?.length).toBe(1);
  });
});

// The owner's rule on Latin letters (lib/plain-latin.ts): no marks that the page's language does not have.
import { readFileSync } from "node:fs";
import { KEEP, plainLatin, plainLatinHtml } from "../src/lib/plain-latin";
describe("plain Latin letters", () => {
  it("takes the transliteration marks away and makes ʿayn and hamza an apostrophe", () => {
    expect(plainLatin("ṣarf, naḥw, iʿrāb, al-Ājurrūmiyya, Qurʾān, Ḥidāya, Molla Câmî, İzzî")).toBe("sarf, nahw, i'rab, al-Ajurrumiyya, Qur'an, Hidaya, Molla Cami, Izzi");
  });
  it("keeps the letters of the page's own language and never touches Arabic", () => {
    expect(plainLatin("şart, iʿrâb", "tr")).toBe("şart, i'rab");
    expect(plainLatin("élève, ṣarf", "fr")).toBe("élève, sarf");
    expect(plainLatin("الْكَلَامُ أَوْ إِلَى ṣarf")).toBe("الْكَلَامُ أَوْ إِلَى sarf");
  });
  it("on French pages takes â î û from the transliteration and keeps them in French words", () => {
    const fr = (s: string) => plainLatin(s, "fr");
    expect(fr("l'i'râb")).toBe("l'i'rab");
    expect(fr("Sîbawayh")).toBe("Sibawayh");
    expect(fr("al-Suyûtî")).toBe("al-Suyuti");
    expect(fr("wa-lâ")).toBe("wa-la");
    expect(fr("Abû Hayyân")).toBe("Abu Hayyan");
    expect(fr("tikrâr")).toBe("tikrar");
    expect(fr("qu'Allâh, d'Abû, ma'mûr, -ât")).toBe("qu'Allah, d'Abu, ma'mur, -at");
    expect(fr("l'âge")).toBe("l'âge");
    expect(fr("une île")).toBe("une île");
    expect(fr("il connaît")).toBe("il connaît");
    expect(fr("bien sûr")).toBe("bien sûr");
    expect(fr("le théâtre")).toBe("le théâtre");
    expect(fr("à la fête")).toBe("à la fête");
    expect(fr("le maître")).toBe("le maître");
    expect(fr("Âge, presqu'île, paraît-il, fût-ce, appelâmes")).toBe("Âge, presqu'île, paraît-il, fût-ce, appelâmes");
    // As Astro writes the apostrophe in a page.
    expect(fr("l&#39;i&#39;râb et l&#39;âme")).toBe("l&#39;i&#39;rab et l&#39;âme");
    expect(fr("le wâw (ʿâmil), « lâ » ; élève")).toBe("le waw ('amil), « la » ; élève");
    // Other languages are unchanged: Turkish and Dutch never keep â î û.
    expect(plainLatin("Câmî, şart", "tr")).toBe("Cami, şart");
    expect(plainLatin("âge, één", "nl")).toBe("age, één");
  });
  it("in a page, text in another language (its own lang attribute) follows that language", () => {
    // A French page with the Turkish translation of a passage under the French one (components/Translation.astro).
    const tr = `<div class="tr-v" data-tr-lang="tr" lang="tr" dir="ltr"><p class="tr-name">Türkçe</p><p class="seg-en">Basralılar şöyle der: çünkü asıl olan masdardır, Sîbawayh'e göre.</p></div>`;
    expect(plainLatinHtml(`<html lang="fr"><body><p>l'élève et l'i'râb, Sîbawayh, ṣarf</p>${tr}<p>Ğ à ş</p></body></html>`, "fr")).toBe(
      `<html lang="fr"><body><p>l'élève et l'i'rab, Sibawayh, sarf</p><div class="tr-v" data-tr-lang="tr" lang="tr" dir="ltr"><p class="tr-name">Türkçe</p><p class="seg-en">Basralılar şöyle der: çünkü asıl olan masdardır, Sibawayh'e göre.</p></div><p>G à s</p></body></html>`,
    );
    // An English page with French and Turkish blocks: each keeps its own letters, the English around them none.
    expect(plainLatinHtml(`<p>naḥw, café</p><div lang="fr"><p>Il a été dit : l'âge, Sîbawayh, çünkü</p></div><div lang="tr"><p>çünkü, été, Câmî</p></div><p>été, çünkü</p>`, "en")).toBe(
      `<p>nahw, cafe</p><div lang="fr"><p>Il a été dit : l'âge, Sibawayh, çünkü</p></div><div lang="tr"><p>çünkü, ete, Cami</p></div><p>ete, cunku</p>`,
    );
    // The language menu and the settings: names of languages in their own letters.
    expect(plainLatinHtml(`<a href="/fr/" hreflang="fr" lang="fr">Français</a> <option value="tr" lang="tr">Türkçe</option> Français`, "en")).toBe(
      `<a href="/fr/" hreflang="fr" lang="fr">Français</a> <option value="tr" lang="tr">Türkçe</option> Francais`,
    );
  });
  it("follows nested lang attributes, void elements and attribute values, and leaves scripts to the page", () => {
    // Nested: Arabic (and its Latin transliteration) inside a Turkish block keeps no marks; Turkish again after it.
    expect(plainLatinHtml(`<div lang="tr">şart <span lang="ar">الْكَلَامُ ṣarf ş</span> ş <div>ğ</div> ö</div> ş`, "en")).toBe(
      `<div lang="tr">şart <span lang="ar">الْكَلَامُ sarf s</span> ş <div>ğ</div> ö</div> s`,
    );
    // A void element does not open a scope: after <br> and <img> the Turkish block goes on until its own end tag.
    expect(plainLatinHtml(`<div lang="tr">ş<br>ş<img src="a.png" alt="ğ">ş<path d="M0"/>ş</div>ş`, "fr")).toBe(
      `<div lang="tr">ş<br>ş<img src="a.png" alt="ğ">ş<path d="M0"/>ş</div>s`,
    );
    // Attribute values inside the block, and on the element itself, follow its language; outside, the page's.
    expect(plainLatinHtml(`<div lang="tr" title="Türkçe"><button data-copy="çünkü, iʿrāb">ş</button></div><button data-copy="çünkü">x</button>`, "en")).toBe(
      `<div lang="tr" title="Türkçe"><button data-copy="çünkü, i'rab">ş</button></div><button data-copy="cunku">x</button>`,
    );
    // The copy button of a Turkish block is the French page's interface (its own lang): "Copié" keeps its é.
    expect(plainLatinHtml(`<div lang="tr"><p>göre</p><p lang="fr"><button data-done="Copié">Copier, ş</button></p></div>`, "fr")).toBe(
      `<div lang="tr"><p>göre</p><p lang="fr"><button data-done="Copié">Copier, s</button></p></div>`,
    );
    // An English fallback (lang="en") on a Turkish page keeps no marks.
    expect(plainLatinHtml(`<p>şart</p><p lang="en">şart, naḥw</p>`, "tr")).toBe(`<p>şart</p><p lang="en">sart, nahw</p>`);
    // Scripts and styles follow the page, as before, and their content is not read as tags.
    expect(plainLatinHtml(`<div lang="tr"><script type="application/ld+json">{"x":"ş <div lang='fr'> é"}</script>ş</div>`, "en")).toBe(
      `<div lang="tr"><script type="application/ld+json">{"x":"s <div lang='fr'> e"}</script>ş</div>`,
    );
    // An element left open ends with its sibling or with the element around it.
    expect(plainLatinHtml(`<ul><li lang="tr">ş<li>ş</ul><select><option lang="tr">ş</select>ş<p>ş</p>`, "en")).toBe(`<ul><li lang="tr">ş<li>s</ul><select><option lang="tr">ş</select>s<p>s</p>`);
    // data-tr-lang, hreflang and a comment are not a lang attribute.
    expect(plainLatinHtml(`<div data-tr-lang="tr" hreflang="tr"><!-- <p lang="tr"> -->ş</div>`, "en")).toBe(`<div data-tr-lang="tr" hreflang="tr"><!-- <p lang="tr"> -->s</div>`);
  });
  it("the news script keeps the same letters per language as the pages", () => {
    const src = readFileSync(new URL("../src/scripts/parent-news.js", import.meta.url), "utf8");
    const copy = src.match(/const KEEP = (\{[^}]*\});/)?.[1];
    expect(copy && JSON.parse(copy.replace(/(\w+):/g, '"$1":'))).toEqual(KEEP);
  });
  it("in a Turkish block, transliteration keeps only the Turkish letters", () => {
    expect(plainLatinHtml(`<p lang="tr">İ'râb, iʿrāb, Sîbawayh, Molla Câmî, İzzî</p><p>İ'râb</p>`, "en")).toBe(`<p lang="tr">İ'rab, i'rab, Sibawayh, Molla Cami, İzzi</p><p>I'rab</p>`);
    expect(plainLatinHtml(`<p lang="tr">İ'râb</p><p>İ'râb, l'âge</p>`, "fr")).toBe(`<p lang="tr">İ'rab</p><p>I'rab, l'âge</p>`);
  });
});

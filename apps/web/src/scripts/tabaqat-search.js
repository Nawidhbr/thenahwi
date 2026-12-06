// Loaded by the page of an alphabetical ṭabaqāt book (pages/[locale]/tabaqat/[book]/index.astro, the Bughya): the book's
// entries stand on the pages of its sections, so the search of the whole book reads them from entries.json (made by
// [book]/entries.json.ts) once the reader types or picks a century, and lists the first matches in the same rows as the
// sections' pages. Matching and the marks follow the site search (window.__hl, see HighlightLib). The old addresses of a
// section on this page (#s3, #section=s3) and of the parts after the entries (#kuna) lead to their own pages;
// #century=c9 still picks a century. An entry whose page is not built in the page's language (a Bughya entry not yet
// translated into it) leads to its English page.
(() => {
  const V = JSON.parse(document.currentScript.dataset.vars);
  const box = document.querySelector("[data-tb-search]");
  if (!box) return;
  const H = window.__hl;
  const input = box.querySelector("[data-tb-q]");
  const select = box.querySelector("[data-tb-century]");
  const list = box.querySelector("[data-tb-results]");
  const shown = box.querySelector("[data-tb-shown]");
  const none = box.querySelector("[data-tb-none]");
  const clear = box.querySelector("[data-tb-clear]");

  const hash = new URLSearchParams(location.hash.slice(1));
  const old = location.hash.match(/^#s(\d+)$/)?.[1] ?? hash.get("section")?.match(/^s(\d+)$/)?.[1];
  if (old) {
    location.replace(V.section.replace("{n}", old));
    return;
  }
  // The parts after the entries were folds on this page (#kuna, #hadith …): each has its own page now.
  const part = location.hash.slice(1);
  if (V.parts.includes(part)) {
    location.replace(V.appendix.replace("{id}", part));
    return;
  }

  let rows = null;
  let failed = false;
  const load = async () => {
    if (rows || failed) return rows;
    try {
      const res = await fetch(V.src);
      if (!res.ok) throw new Error(String(res.status));
      // [n, id, name, heading, year, century, place, pages, section, other names, 1 when its page is in this language]
      rows = (await res.json()).map((r) => ({ r, q: [r[2], r[3], r[6], r[4], r[1].replace(/-/g, " "), r[9]].join(" ").toLowerCase() }));
    } catch {
      failed = true;
    }
    return rows;
  };

  const el = (tag, cls, text) => {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text) e.textContent = text;
    return e;
  };
  const row = ([n, id, name, heading, year, , place, pages, , , own]) => {
    const li = el("li");
    const a = el("a", "tb-row");
    a.href = (own ? V.entry : V.entryEn).replace("{id}", id);
    if (!own) a.hreflang = "en";
    // The name isolated (<bdi>), so a final apostrophe stays with it on a right-to-left page (lib/rtl-latin.ts).
    a.append(el("span", "tb-row-n", String(n)), el("bdi", "tb-row-name", name));
    // A page range stays left to right on a right-to-left page (lib/tabaqat.ts, ltrRun).
    const run = document.documentElement.dir === "rtl" ? `\u2066${pages}\u2069` : pages;
    const meta = [year && `${V.died} ${year}`, place, (pages.includes("–") ? V.pages : V.page).replace("{pages}", run)].filter(Boolean).join(" · ");
    a.append(el("span", "tb-row-meta", meta));
    const ar = el("span", "kufi tb-row-ar", heading);
    ar.lang = "ar";
    a.append(ar);
    li.append(a);
    return li;
  };

  let turn = 0;
  const apply = async () => {
    const ts = H.terms(input.value);
    const century = select.value;
    const on = ts.length > 0 || !!century;
    const h = new URLSearchParams();
    if (century) h.set("century", century);
    const s = h.toString();
    history.replaceState(null, "", s ? `#${s}` : location.pathname);
    select.parentElement.classList.toggle("is-set", !!century);
    clear.hidden = !on;
    if (!on) {
      list.hidden = true;
      list.replaceChildren();
      shown.textContent = "";
      none.hidden = true;
      return;
    }
    const mine = ++turn;
    await load();
    if (mine !== turn) return;
    if (!rows) {
      shown.textContent = V.offline;
      list.hidden = true;
      return;
    }
    const hits = rows.filter((x) => (!century || `c${x.r[5]}` === century) && (ts.length === 0 || H.matches(x.q, ts)));
    const first = hits.slice(0, V.max);
    list.replaceChildren(...first.map((x) => row(x.r)));
    if (ts.length > 0) H.mark(list, ts);
    list.hidden = first.length === 0;
    none.hidden = hits.length > 0;
    shown.textContent = hits.length === 0 ? "" : hits.length > V.max ? V.more.replace("{n}", hits.length).replace("{max}", V.max) : V.shown.replace("{n}", hits.length).replace("{m}", rows.length);
  };

  let timer = 0;
  input.addEventListener("input", () => {
    clearTimeout(timer);
    timer = setTimeout(apply, 150);
  });
  select.addEventListener("change", apply);
  clear.addEventListener("click", () => {
    input.value = "";
    select.value = "";
    apply();
    input.focus();
  });
  if (hash.get("century")) {
    select.value = hash.get("century");
    if (select.value) apply();
  }
})();

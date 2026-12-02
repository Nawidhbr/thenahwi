// Loaded by the primer lesson pages: "Copy" puts a passage of the original on the clipboard (see CLAUDE.md, Scripts).
// A button with `data-copy` copies that text (it differs from what is shown: the word pop-ups); a button with
// `data-copy-shown` copies the text its translation block shows (`.seg-en` of its `.tr-v`), so a translation in another
// language keeps its own letters (Translation.astro: the attribute would follow the page's letters, "göre" → "gore").
(() => {
  const text = (b) => {
    if (b.hasAttribute("data-copy")) return b.dataset.copy;
    const shown = b.closest(".tr-v")?.querySelector(".seg-en");
    return shown ? shown.textContent.trim() : "";
  };
  for (const b of document.querySelectorAll("[data-copy], [data-copy-shown]")) {
    const label = b.textContent;
    b.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(text(b));
        b.textContent = b.dataset.done || label;
        setTimeout(() => { b.textContent = label; }, 1600);
      } catch {}
    });
  }
})();

// Loaded by pages/[locale]/index.astro right after the home page's short film (moved out of the page so browsers cache it;
// see CLAUDE.md). A reader who asked for less motion gets the film's last frame as a still and nothing plays.
try {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
    for (const v of document.querySelectorAll("video[data-still]")) {
      v.removeAttribute("autoplay");
      v.pause();
      v.preload = "none";
      v.poster = v.dataset.still;
      for (const s of v.querySelectorAll("source")) s.remove();
      v.load();
    }
  }
} catch {}

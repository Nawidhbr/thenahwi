import type { APIRoute } from "astro";
import { SITE } from "../config/site";

export const GET: APIRoute = () =>
  new Response(
    JSON.stringify(
      {
        name: `${SITE.name}: learn sarf and nahw`,
        short_name: SITE.name,
        description: "Sarf and nahw, Arabic grammar as the madrasa teaches it: a free encyclopedia, a conjugation tool, and the books of three madrasa paths read lesson by lesson, with tests and tikrar.",
        lang: "en",
        id: "/en/",
        start_url: "/en/",
        scope: "/",
        display: "standalone",
        // The white header of "Atlas" (BaseLayout's theme-color is #0b1220 in dark mode; a manifest has one colour).
        background_color: "#ffffff",
        theme_color: "#ffffff",
        categories: ["education", "books"],
        // apps/web/scripts/make-icons.mjs: the header's mark, an ink square with the letter in white.
        icons: [
          { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
          { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png" },
          { src: "/icons/icon-maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
          { src: "/favicon.svg", sizes: "any", type: "image/svg+xml" },
        ],
        // Shown by browsers when the site is installed, and read by app stores (public/screenshots/, made with the
        // store screenshots by apps/web/scripts/make-screenshots.mjs).
        screenshots: [
          { src: "/screenshots/narrow-home.webp", sizes: "540x960", type: "image/webp", form_factor: "narrow", label: "The encyclopedia of sarf and nahw" },
          { src: "/screenshots/narrow-study.webp", sizes: "540x960", type: "image/webp", form_factor: "narrow", label: "The study portal: three madrasa paths" },
          { src: "/screenshots/narrow-progress.webp", sizes: "540x960", type: "image/webp", form_factor: "narrow", label: "Your progress, book by book" },
          { src: "/screenshots/wide-home.webp", sizes: "1280x720", type: "image/webp", form_factor: "wide", label: "The encyclopedia of sarf and nahw" },
          { src: "/screenshots/wide-progress.webp", sizes: "1280x720", type: "image/webp", form_factor: "wide", label: "Your progress, book by book" },
        ],
        shortcuts: [
          { name: "Study", url: "/en/study/" },
          { name: "Text", url: "/en/text/" },
          { name: "Practice", url: "/en/practice/" },
          { name: "Progress", url: "/en/study/progress/" },
        ],
      },
      null,
      2,
    ),
    { headers: { "Content-Type": "application/manifest+json" } },
  );

import { defineMiddleware } from "astro:middleware";
import { plainLatin, plainLatinHtml } from "./lib/plain-latin";
import { rtlLatin } from "./lib/rtl-latin";
import { RTL } from "./i18n";

// Every page and data file is served with plain Latin letters (lib/plain-latin.ts): the content keeps its scholarly
// transliteration, the reader sees it without the marks. The language is the first part of the address. On a
// right-to-left page an apostrophe at the edge of a Latin name is tied to it (lib/rtl-latin.ts).
const TEXT = /^(text\/html|application\/json|application\/manifest\+json|text\/javascript|application\/javascript)/;

export const onRequest = defineMiddleware(async (context, next) => {
  const response = await next();
  const type = response.headers.get("content-type") ?? "";
  const path = context.url.pathname;
  if (!TEXT.test(type) && !/\.(json|js|webmanifest)$/.test(path) && !path.endsWith("/")) return response;
  const locale = path.split("/")[1] || "en";
  const body = await response.text();
  // A page follows its `lang` attributes too (a Turkish translation on a French page keeps ş); data files the address.
  const plain = type.startsWith("text/html") || path.endsWith("/") ? plainLatinHtml(body, locale) : plainLatin(body, locale);
  const out = RTL.has(locale) && (type.startsWith("text/html") || path.endsWith("/")) ? rtlLatin(plain) : plain;
  return new Response(out, { status: response.status, statusText: response.statusText, headers: response.headers });
});

/**
 * Single source of truth for the site's address and indexing state.
 *
 * - SITE_URL: the canonical origin. Changing the domain is this one value
 *   (https://thenahwi.com; www.thenahwi.com redirects there, set in the Vercel domain settings).
 * - INDEXING: "on" allows search engines to index the site. Anything else
 *   (including unset) puts noindex on every page.
 *
 * Preview deployments on Vercel are never indexed, whatever INDEXING says.
 */

import { SUPABASE_PUBLIC } from "./supabase-public";

const env = process.env;

export const SITE_URL = (env.SITE_URL ?? "https://thenahwi.com").replace(/\/+$/, "");

const isPreview = env.VERCEL_ENV !== undefined && env.VERCEL_ENV !== "production";

export const INDEXING = env.INDEXING === "on" && !isPreview;

/** Cookieless page counts (Vercel Web Analytics), only on the production deployment. */
export const ANALYTICS = env.VERCEL_ENV === "production" && env.ANALYTICS !== "off";

/**
 * Supabase (project in the EU, Frankfurt), for optional accounts and progress on every device (phase 3), later licences.
 * The URL and the publishable key are public by design (row-level security guards the data) and live in
 * config/supabase-public.ts, which browser code can import; the secret service-role key lives only in Vercel as
 * SUPABASE_SERVICE_ROLE_KEY and is read by server functions, never by a page.
 */
export const SUPABASE = SUPABASE_PUBLIC;

/**
 * Accounts (sign in with email or Google, /<locale>/account/), in The Nahwi's schema `nahwi` of The Mantiqi's Supabase
 * project, which it shares (decisions 2026-12-18; docs/setup-new-site.md, step 6). On since 18 December 2026, when
 * supabase/nahwi-schema.sql ran in that project and `nahwi` was exposed. False hides the account button, the questions
 * and remarks under the lessons and the account part of the privacy page again.
 */
export const ACCOUNTS = true;

/**
 * Sign in with Apple (a "Continue with Apple" button under Google's, on the account page and in the subscribe window,
 * and Apple's paragraph on the privacy page). On since 19 December 2026 (decided 18 December), on the website, with
 * The Mantiqi's Services ID (com.themantiqi.web) through the shared Supabase project, as Google's sign-in is: Apple's
 * screen names The Mantiqi, and The Nahwi has no Services ID or secret of its own (decisions 2026-12-19). The Mantiqi's
 * secret, renewed every six months, serves both sites; false hides the button again if Apple sign-in ever fails. The
 * iPhone app's com.thenahwi.app is still to be added to the provider's Client IDs (docs/setup-new-site.md, step 11).
 */
export const APPLE_SIGN_IN = true;

/**
 * Support (components/SupportDialog.astro): the "Support" button in the header and the footer opens a window with
 * a gift of any amount at donateUrl (a Stripe Payment Link, a
 * PayPal donate link or a LaunchGood page; Paddle sells products only, so gifts go elsewhere). Without donateUrl the
 * button stays hidden. (DONATE_URL at build time overrides it.) Since 19 December 2026 The Mantiqi's own Stripe
 * Payment Link (a free amount), the same as on themantiqi.com (decisions 2026-12-19): the gift is paid on The
 * Mantiqi's page at Stripe, which the window and the privacy page say. Never shown in the apps (data-app: Android and
 * iPhone; chrome.css hides every [data-support], SupportDialog.astro opens nothing there).
 */
export const SUPPORT = { donateUrl: env.DONATE_URL || "https://buy.stripe.com/6oU8wOdkGg2g1rAe6x2VG00" };

/**
 * The Mantiqi, the parent site (decisions 2026-11-26): The Nahwi is a site of The Mantiqi. Its address and accounts are
 * The Nahwi's, its news page gathers the news of naḥw and ṣarf (field `nahw` of its news, read in the browser from
 * its feed by scripts/parent-news.js), and it stands as parentOrganization in the structured data.
 */
export const PARENT = {
  name: "The Mantiqi",
  arabicName: "المَنْطِقِيّ",
  url: "https://themantiqi.com",
  /** Its news page with the naḥw and ṣarf filter on, and the feed the news blocks read. */
  news: "https://themantiqi.com/en/news/#field=nahw",
  feed: "https://themantiqi.com/en/news/feed.xml",
  newsField: "nahw",
};

export const SITE = {
  name: "The Nahwi",
  /** The contact address: The Mantiqi's (Zoho Mail on themantiqi.com), since The Nahwi is one of its sites. */
  email: "info@themantiqi.com",
  /**
   * The accounts in the row under every page and on the contact page (components/SocialLinks.astro): The Mantiqi's,
   * which post for The Nahwi too. Not the Organization's sameAs, since they are the parent's (lib/structured-data.ts).
   */
  social: [
    { name: "Instagram", kind: "instagram", handle: "@the_mantiqi", url: "https://www.instagram.com/the_mantiqi/" },
    { name: "Telegram", kind: "telegram", handle: "@themantiqi", url: "https://t.me/themantiqi" },
    { name: "X", kind: "x", handle: "@TheMantiqi", url: "https://x.com/TheMantiqi" },
  ] as { name: string; kind: string; handle: string; url: string }[],
  /**
   * The apps in the stores, for the buttons under every page (components/AppBadges.astro), as on The Mantiqi.
   * `appStore` stays null until the iPhone app is in the App Store: the button then says "coming soon".
   */
  apps: {
    googlePlay: "https://play.google.com/store/apps/details?id=com.thenahwi.app",
    appStore: null as string | null,
  },
  arabicName: "النَّحْوِيّ",
  /** The wordmark in the header: unvocalised, as a logo, by choice. */
  arabicWordmark: "النحوي",
  tagline: "Ṣarf and naḥw: Arabic grammar as the madrasa teaches it",
  defaultLocale: "en",
  /**
   * Languages offered in the language menu. A language gets pages once its
   * translation is complete (packages/content/i18n/<code>/) and it has an
   * interface dictionary (src/i18n/<code>.json); see LIVE_LOCALES.
   */
  languages: [
    { code: "en", name: "English", english: "English", dir: "ltr" },
    { code: "nl", name: "Nederlands", english: "Dutch", dir: "ltr" },
    { code: "ar", name: "العربية", english: "Arabic", dir: "rtl" },
    { code: "ur", name: "اردو", english: "Urdu", dir: "rtl" },
    { code: "fa", name: "فارسی", english: "Persian", dir: "rtl" },
    { code: "tr", name: "Türkçe", english: "Turkish", dir: "ltr" },
    { code: "id", name: "Bahasa Indonesia", english: "Indonesian", dir: "ltr" },
    { code: "ru", name: "Русский", english: "Russian", dir: "ltr" },
    // In preparation: French, for the North-African madrasa path (the Maghrib).
    { code: "fr", name: "Français", english: "French", dir: "ltr" },
  ] as const,
};


export function absoluteUrl(path: string): string {
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}

/**
 * Access and prices. Three levels: without an account (the encyclopedia and three preview lessons in every
 * book), a free account (also the whole al-Mabādiʾ course, level 0, the introduction before every path), and full access
 * (every path, level and lesson; a subscription by the month or by the year). Payments run through Paddle, the merchant of record (it sells, charges and pays the
 * VAT of every country). One subscription covers The Nahwi and The Mantiqi (decisions 2026-12-19): the checkout sells
 * The Mantiqi's own prices in The Mantiqi's Paddle account, whose webhook writes the licence into The Mantiqi's
 * licences, read here through nahwi.mantiqi_licences() (lib/licences.ts). Prices are in euro (in pounds in the UK),
 * lower outside the West: the amounts and country lists are in pricing.json, a copy of The Mantiqi's, which only The
 * Mantiqi's repository writes into Paddle (writtenBy; this repository's paddle-prices.yml runs by hand and sends nothing).
 *
 * Two switches, each off until set to "on" (as an environment variable at build time, or by changing the default):
 * CHECKOUT: the pricing page offers the Paddle checkout (otherwise full access shows "opens soon");
 * PAYWALL: lessons are locked by access (previews / free book / full access); otherwise everything stays open.
 * Turn on CHECKOUT once Paddle has approved the site, PAYWALL when full access is launched.
 */
import pricing from "./pricing.json";

export const CHECKOUT = (process.env.CHECKOUT ?? "off") === "on";
export const PAYWALL = (process.env.PAYWALL ?? "off") === "on";

/** The book a free account opens in full (a book id of the study portal; "mabadi" is the terms of the first reading). */
export const FREE_BOOK = "mabadi";

export const PRICES = {
  currency: pricing.currency,
  /** The West (EU, UK, North America, the Gulf, …): the base price. */
  base: pricing.base,
  /** Less than half (Turkey, Malaysia, South Africa, …). */
  /** The UK, in pounds (the same value as the base price). */
  uk: pricing.uk,
  middle: { monthly: pricing.middle.monthly, yearly: pricing.middle.yearly },
  /** The lowest (India, Pakistan, Indonesia, Egypt, …); offered yearly only on the site, since most of a small monthly payment would go to fees (the monthly price exists in Paddle as a fallback). */
  low: { monthly: null, yearly: pricing.low.yearly },
} as const;

/**
 * Paddle (live): the two prices of the product "Full access" (monthly and yearly subscriptions; the retired lifetime
 * price is kept in pricing.json for the record), the price of a hearts refill (a one-time €1 product;
 * empty until made in Paddle, and then no refill is offered) and the client-side token; all public, the checkout names them.
 */
export const PADDLE = pricing.paddle;

/** Countries with the middle price (ISO codes). */
export const MIDDLE_COUNTRIES: string[] = pricing.middle.countries;

/** Countries with the lowest price. */
export const LOW_COUNTRIES: string[] = pricing.low.countries;

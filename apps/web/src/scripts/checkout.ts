// The pricing page with CHECKOUT on (config/pricing.ts): shows the reader's own country's prices in the full-access
// column (Paddle.js, lib/paddle-client.ts); its buttons carry data-subscribe and open the subscribe window
// (components/SubscribeDialog.astro), which signs in and pays.
import { prices, type PaddleConfig } from "../lib/paddle-client";

const report = (e: unknown, where: string) => (window as unknown as { __report?: (e: unknown, w: string) => void }).__report?.(e, where);

export function start() {
  const box = document.querySelector<HTMLElement>("[data-checkout]");
  if (!box) return;
  const c = JSON.parse(box.dataset.vars || "{}") as PaddleConfig & { perYear: string };
  prices(c)
    .then((p) => {
      if (p.low) box.dataset.low = "";
      const num = document.querySelector<HTMLElement>('[data-price="monthly"]');
      const unit = num?.nextElementSibling as HTMLElement | null;
      const line = document.querySelector<HTMLElement>("[data-price-line]");
      // The lowest group is offered yearly only: the yearly price takes the big line.
      if (p.low && p.yearly && num && line) { num.textContent = p.yearly; if (unit) unit.textContent = c.perYear; line.textContent = ""; }
      else {
        if (p.monthly && num) num.textContent = p.monthly;
        if (p.yearly && line) line.textContent = (line.dataset.priceLine || "").replace("{price}", p.yearly);
      }
    })
    .catch((e) => report(e, "pricing prices"));
}

/**
 * A reader whose full access is known (html[data-access="paid"]: set before paint by head-study.js from the licence
 * kept in the browser, or for staff, and kept up to date by lib/account-sync.ts, which sends nahwi:access) sees "You
 * have full access, until …" with a link to the account page, worded like the account page (no date for access without
 * an end: lifetime, a code for good, staff). The buttons ([data-buy]) are hidden by account.css on the same attribute.
 * Signed out, free, expired or not yet known: the buttons, as before.
 */
export function showAccess() {
  const note = document.querySelector<HTMLElement>("[data-have]");
  const text = note?.querySelector<HTMLElement>("[data-have-text]");
  if (!note || !text) return;
  const words = JSON.parse(note.dataset.vars || "{}") as { until: string; open: string };
  const show = () => {
    const full = document.documentElement.dataset.access === "paid";
    note.hidden = !full;
    if (!full) return;
    let until: string | null = null;
    try {
      const l = JSON.parse(localStorage.getItem("nahwi-access") || "null") as { paid?: boolean; until?: string | null } | null;
      if (l?.paid && l.until && Date.parse(l.until) > Date.now()) until = l.until;
    } catch {}
    const date = until ? new Intl.DateTimeFormat(document.documentElement.lang, { dateStyle: "long" }).format(new Date(until)) : "";
    text.textContent = until ? words.until.replace("{date}", date) : words.open;
  };
  show();
  window.addEventListener("nahwi:access", show);
}

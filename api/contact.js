/**
 * The contact form (/<locale>/contact/): sends the message to SITE.email (info@themantiqi.com, The Mantiqi's address:
 * The Nahwi is one of its sites), with the writer's address as Reply-To, so an answer goes straight back to them.
 * Nothing is stored here.
 *
 * Two ways, the first that is set up:
 *   - With RESEND_API_KEY in this project's Vercel, it mails the message itself through Resend (https://resend.com).
 *   - Without it (as in production since 20 December 2026: the owner keeps no mail key here), it forwards the checked
 *     message to The Mantiqi's own contact function (PARENT_CONTACT), which mails it with The Mantiqi's key, with
 *     `site: "nahwi"` so that its subject and text name The Nahwi, and the page's own `t` so that its time check sees
 *     the real time on the page. The browser gets The Mantiqi's answer as it is (503 only when The Mantiqi has no key
 *     either), or 502 when The Mantiqi cannot be reached (decisions 2026-12-20).
 * Either way, when the site cannot send, the page offers the writer's own mail program.
 *
 * Vercel environment variables (none needed):
 *   RESEND_API_KEY  the API key, to mail from here instead of through The Mantiqi
 *   CONTACT_FROM    the sender, on a domain verified in Resend (default: The Nahwi <contact@thenahwi.com>; The Mantiqi's
 *                   Resend account can verify thenahwi.com beside themantiqi.com)
 *   CONTACT_TO      where messages go (default: info@themantiqi.com)
 *
 * Spam: a hidden field that people leave empty, a minimum time on the page, and limits on every field; a robot is
 * dropped here, never forwarded.
 */
const LIMITS = { name: 120, email: 200, topic: 40, page: 300, message: 5000 };
const TOPICS = ["question", "correction", "course", "news", "other"];
const EMAIL = /^[^\s@<>"]+@[^\s@<>"]+\.[^\s@<>"]+$/;
/** The Mantiqi's contact function: `PARENT.url` of apps/web/src/config/site.ts, which a function cannot import, and
 * /api/contact/ (with the slash, as the site serves it; test/contact.test.js checks it against PARENT.url). */
const PARENT_CONTACT = "https://themantiqi.com/api/contact/";

export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ ok: false, error: "method" });
  }
  let b = req.body;
  if (typeof b === "string") {
    try {
      b = JSON.parse(b);
    } catch {
      b = {};
    }
  }
  b = b && typeof b === "object" ? b : {};
  const f = Object.fromEntries(Object.keys(LIMITS).map((k) => [k, String(b[k] ?? "").trim()]));

  // A filled-in hidden field, or a form sent within three seconds of opening it, is a robot: say "sent" and drop it.
  const elapsed = Date.now() - Number(b.t || 0);
  if (b.website || !(elapsed > 3000)) return res.status(200).json({ ok: true });

  if (!f.name || !EMAIL.test(f.email) || f.message.length < 5 || !TOPICS.includes(f.topic)) return res.status(400).json({ ok: false, error: "invalid" });
  if (Object.entries(LIMITS).some(([k, n]) => f[k].length > n)) return res.status(400).json({ ok: false, error: "long" });

  const lang = String(b.locale || "").slice(0, 5);
  const key = process.env.RESEND_API_KEY;
  if (!key) return forward(res, { ...f, locale: lang, t: Number(b.t || 0), site: "nahwi" });

  const subject = `[The Nahwi · ${f.topic}] ${f.name}`.replace(/[\r\n]+/g, " ");
  const text = [`Name: ${f.name}`, `Email: ${f.email}`, `Topic: ${f.topic}`, f.page ? `Page: ${f.page}` : null, lang ? `Language: ${lang}` : null, "", f.message].filter((x) => typeof x === "string").join("\n");

  try {
    const r = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: process.env.CONTACT_FROM || "The Nahwi <contact@thenahwi.com>",
        to: [process.env.CONTACT_TO || "info@themantiqi.com"],
        reply_to: f.email,
        subject,
        text,
      }),
    });
    if (!r.ok) return res.status(502).json({ ok: false, error: "send" });
    return res.status(200).json({ ok: true });
  } catch {
    return res.status(502).json({ ok: false, error: "send" });
  }
}

/**
 * Passes a checked message on to The Mantiqi's contact function and its answer back to the browser. The hidden field
 * is never passed on: a message that reaches here has it empty.
 */
async function forward(res, message) {
  let r;
  try {
    r = await fetch(PARENT_CONTACT, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(message),
    });
  } catch {
    return res.status(502).json({ ok: false, error: "send" });
  }
  const j = await r.json().catch(() => null);
  if (!j || typeof j !== "object" || typeof j.ok !== "boolean") return res.status(502).json({ ok: false, error: "send" });
  return res.status(r.status).json(j);
}

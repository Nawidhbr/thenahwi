/**
 * POST /api/apple-revoke/ (with the slash) — before an account that signed in with Apple is deleted in the iPhone
 * app, the account page sends Apple's fresh authorization code here with the reader's Supabase token; Apple's token
 * is then revoked (api/_apple.js). The account page deletes the account whatever this answers. Ported from The
 * Mantiqi's api/apple-revoke.js; unlike there, Supabase is asked who the token belongs to with the project's public
 * (publishable) key, which is enough for /auth/v1/user with the reader's own token, so The Nahwi needs no Supabase
 * secret for it (decisions 2026-12-19: no SUPABASE_SERVICE_ROLE_KEY in The Nahwi's Vercel).
 *
 * Vercel environment variables (set by the owner; without them this answers 503 and the account is still deleted):
 *   APPLE_SIGNIN_KEY_ID        the Key ID of a Sign in with Apple key enabled for com.thenahwi.app (Apple Developer → Keys)
 *   APPLE_SIGNIN_KEY           the text of that key's .p8 file, "-----BEGIN PRIVATE KEY-----" and all
 *
 * Answers 200 when revoked; 400 without a code; 401 without a valid token; 403 for an account without Apple;
 * 409 when the code is another Apple ID's; 502 when Apple refuses; 503 when the key is not set.
 */
import { appleKey, appleSubs, revokeWithCode } from "./_apple.js";
import { SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY } from "./_signin.js";

const json = (data, status = 200) => Response.json(data, { status, headers: { "Cache-Control": "no-store" } });

export function POST(request) {
  return handle(request, { env: process.env, fetchImpl: fetch });
}

/** The work, with the environment and fetch passed in (tests give their own). */
export async function handle(request, { env, fetchImpl }) {
  const key = appleKey(env);
  if (!key) return json({ ok: false, error: "unconfigured" }, 503);
  const token = /^Bearer\s+(\S+)$/i.exec(request.headers.get("authorization") || "")?.[1];
  if (!token) return json({ ok: false, reason: "token" }, 401);
  let code;
  try { code = (await request.json())?.code; } catch {}
  if (typeof code !== "string" || !code || code.length > 2000) return json({ ok: false, reason: "code" }, 400);

  const who = await fetchImpl(`${SUPABASE_URL}/auth/v1/user`, { headers: { apikey: SUPABASE_PUBLISHABLE_KEY, Authorization: `Bearer ${token}` } });
  if (!who.ok) return json({ ok: false, reason: "token" }, 401);
  const subs = appleSubs(await who.json().catch(() => null));
  if (!subs.length) return json({ ok: false, reason: "not-apple" }, 403);

  const result = await revokeWithCode({ code, key, subs, fetchImpl });
  if (!result.ok) console.warn("apple revoke refused", result);
  if (result.ok) return json({ ok: true });
  return json({ ok: false, reason: result.step }, result.step === "account" ? 409 : 502);
}

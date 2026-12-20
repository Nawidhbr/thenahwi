/**
 * Revoking Sign in with Apple when an account is deleted in the iPhone app (App Review Guideline 5.1.1(v)): the app
 * asks Apple's sheet once more for a fresh authorization code; api/apple-revoke.js checks the reader with Supabase and
 * hands the code here, which trades it for Apple's refresh token and revokes that, so the app is gone from the
 * reader's "Sign in with Apple" list. Nothing is stored. Tested in apps/web/test/apple-revoke.test.js.
 *
 * The client secret is a short-lived JWT (ES256) signed with the Sign in with Apple key (.p8), made anew for every
 * request, so unlike Supabase's secret it never needs renewing. Ported from The Mantiqi (its api/_apple.js), with The
 * Nahwi's app as the client: the key must be one that Apple has enabled for com.thenahwi.app (store/ios/README.md).
 */
import { createPrivateKey, sign } from "node:crypto";

export const APPLE_TEAM_ID = "75M6B2GXZ2";
export const APP_CLIENT_ID = "com.thenahwi.app";
const APPLE = "https://appleid.apple.com";

const b64url = (buf) => Buffer.from(buf).toString("base64url");

/** The key from Vercel: KEY_ID and the .p8 text (newlines may arrive as "\n"). Null when either is missing. */
export function appleKey(env) {
  const keyId = String(env.APPLE_SIGNIN_KEY_ID || "").trim();
  const pem = String(env.APPLE_SIGNIN_KEY || "").replace(/\\n/g, "\n").trim();
  if (!keyId || !pem.includes("PRIVATE KEY")) return null;
  return { keyId, pem };
}

/** Apple's client secret: a JWT signed with the .p8 key, valid for five minutes. */
export function clientSecret({ keyId, pem }, clientId = APP_CLIENT_ID, now = Date.now()) {
  const iat = Math.floor(now / 1000);
  const head = b64url(JSON.stringify({ alg: "ES256", kid: keyId }));
  const body = b64url(JSON.stringify({ iss: APPLE_TEAM_ID, iat, exp: iat + 300, aud: APPLE, sub: clientId }));
  const sig = sign("sha256", Buffer.from(`${head}.${body}`), { key: createPrivateKey(pem), dsaEncoding: "ieee-p1363" });
  return `${head}.${body}.${b64url(sig)}`;
}

/** The Apple user ids ("sub") of a Supabase user's Apple identities. */
export function appleSubs(user) {
  return (user?.identities || [])
    .filter((i) => i?.provider === "apple")
    .map((i) => String(i.identity_data?.sub || i.id || ""))
    .filter(Boolean);
}

/** The payload of a JWT, unchecked (used only on Apple's own answer, which came over TLS from Apple). */
export function payloadOf(jwt) {
  try { return JSON.parse(Buffer.from(String(jwt).split(".")[1], "base64url").toString("utf8")); } catch { return null; }
}

/**
 * Trades the code for a refresh token and revokes it. Refuses when the code belongs to another Apple ID than the
 * account's. Answers { ok, step, status? }.
 */
export async function revokeWithCode({ code, key, subs, clientId = APP_CLIENT_ID, fetchImpl = fetch, now = Date.now() }) {
  const secret = clientSecret(key, clientId, now);
  const form = (o) => ({ method: "POST", headers: { "content-type": "application/x-www-form-urlencoded" }, body: new URLSearchParams(o).toString() });
  const t = await fetchImpl(`${APPLE}/auth/token`, form({ client_id: clientId, client_secret: secret, code, grant_type: "authorization_code" }));
  if (!t.ok) return { ok: false, step: "token", status: t.status };
  const tokens = await t.json().catch(() => ({}));
  const sub = payloadOf(tokens.id_token)?.sub;
  if (!sub || !subs.includes(String(sub))) return { ok: false, step: "account" };
  const token = tokens.refresh_token || tokens.access_token;
  if (!token) return { ok: false, step: "token" };
  const r = await fetchImpl(`${APPLE}/auth/revoke`, form({ client_id: clientId, client_secret: secret, token, token_type_hint: tokens.refresh_token ? "refresh_token" : "access_token" }));
  return r.ok ? { ok: true, step: "revoke" } : { ok: false, step: "revoke", status: r.status };
}

import { generateKeyPairSync, verify } from "node:crypto";
import { describe, expect, it } from "vitest";
import { APPLE_TEAM_ID, APP_CLIENT_ID, appleKey, appleSubs, clientSecret, payloadOf, revokeWithCode } from "../../../api/_apple.js";
import { handle } from "../../../api/apple-revoke.js";
import { SUPABASE_PUBLISHABLE_KEY } from "../../../api/_signin.js";
import { usesApple } from "../src/lib/app-signin";
import { SUPABASE_PUBLIC } from "../src/config/supabase-public";

// Revoking Sign in with Apple when an account is deleted in the iPhone app (App Review 5.1.1(v)): api/_apple.js and
// api/apple-revoke.js (ported from The Mantiqi, for com.thenahwi.app). Apple and Supabase are answered here.
const { privateKey, publicKey } = generateKeyPairSync("ec", { namedCurve: "P-256" });
const pem = privateKey.export({ type: "pkcs8", format: "pem" });
const key = { keyId: "ABC123DEFG", pem };
const env = { APPLE_SIGNIN_KEY_ID: key.keyId, APPLE_SIGNIN_KEY: pem };
const now = Date.parse("2026-11-26T12:00:00Z");
const idToken = (sub) => `x.${Buffer.from(JSON.stringify({ sub })).toString("base64url")}.y`;
const appleUser = { id: "u1", identities: [{ provider: "google", id: "g1" }, { provider: "apple", id: "001234.abc", identity_data: { sub: "001234.abc" } }] };

/** A stand-in for fetch: answers by URL, and keeps every request with its form. */
function fake(answers) {
  const seen = [];
  const fetchImpl = async (url, init = {}) => {
    seen.push({ url: String(url), headers: init.headers || {}, form: init.body ? Object.fromEntries(new URLSearchParams(String(init.body))) : null });
    const a = answers[String(url)] ?? { status: 404, body: {} };
    return new Response(JSON.stringify(a.body ?? {}), { status: a.status ?? 200 });
  };
  return { seen, fetchImpl };
}
const appleOK = (sub = "001234.abc") => ({
  "https://appleid.apple.com/auth/token": { body: { refresh_token: "r-token", access_token: "a-token", id_token: idToken(sub) } },
  "https://appleid.apple.com/auth/revoke": { body: {} },
});
const request = (body, auth = "Bearer user-token") => new Request("https://thenahwi.com/api/apple-revoke/", {
  method: "POST", headers: { "content-type": "application/json", ...(auth ? { authorization: auth } : {}) }, body: JSON.stringify(body),
});

describe("Apple's client secret", () => {
  it("is an ES256 JWT for the app, from the team, valid for five minutes, that the key's public half verifies", () => {
    const jwt = clientSecret(key, APP_CLIENT_ID, now);
    const [h, p, s] = jwt.split(".");
    expect(JSON.parse(Buffer.from(h, "base64url").toString())).toEqual({ alg: "ES256", kid: "ABC123DEFG" });
    expect(JSON.parse(Buffer.from(p, "base64url").toString())).toEqual({ iss: APPLE_TEAM_ID, iat: now / 1000, exp: now / 1000 + 300, aud: "https://appleid.apple.com", sub: "com.thenahwi.app" });
    const ok = verify("sha256", Buffer.from(`${h}.${p}`), { key: publicKey, dsaEncoding: "ieee-p1363" }, Buffer.from(s, "base64url"));
    expect(ok).toBe(true);
  });
  it("takes the key from Vercel, also with its newlines written as \\n, and nothing without one", () => {
    expect(appleKey({ APPLE_SIGNIN_KEY_ID: " K1 ", APPLE_SIGNIN_KEY: pem.replace(/\n/g, "\\n") })).toEqual({ keyId: "K1", pem: pem.trim() });
    expect(appleKey({ APPLE_SIGNIN_KEY_ID: "K1" })).toBeNull();
    expect(appleKey({ APPLE_SIGNIN_KEY: pem })).toBeNull();
  });
});

describe("which accounts use Apple", () => {
  it("finds the Apple ids of an account, and whether it signed in with Apple", () => {
    expect(appleSubs(appleUser)).toEqual(["001234.abc"]);
    expect(appleSubs({ identities: [{ provider: "google", id: "g1" }] })).toEqual([]);
    expect(appleSubs(null)).toEqual([]);
    expect(usesApple({ app_metadata: { provider: "email", providers: ["email", "apple"] } })).toBe(true);
    expect(usesApple({ app_metadata: { provider: "google", providers: ["google"] }, identities: [{ provider: "google" }] })).toBe(false);
    expect(usesApple(null)).toBe(false);
  });
  it("reads a JWT's payload, and nothing from rubbish", () => {
    expect(payloadOf(idToken("s1"))).toEqual({ sub: "s1" });
    expect(payloadOf("rubbish")).toBeNull();
  });
});

describe("revoking with a fresh code", () => {
  it("trades the code for the refresh token and revokes that, with the same client and secret", async () => {
    const { seen, fetchImpl } = fake(appleOK());
    expect(await revokeWithCode({ code: "c-1", key, subs: ["001234.abc"], fetchImpl, now })).toEqual({ ok: true, step: "revoke" });
    expect(seen.map((r) => r.url)).toEqual(["https://appleid.apple.com/auth/token", "https://appleid.apple.com/auth/revoke"]);
    expect(seen[0].form).toMatchObject({ client_id: "com.thenahwi.app", code: "c-1", grant_type: "authorization_code" });
    expect(seen[1].form).toMatchObject({ client_id: "com.thenahwi.app", token: "r-token", token_type_hint: "refresh_token" });
    expect(seen[1].form.client_secret).toBe(seen[0].form.client_secret);
  });
  it("does not revoke when the code is another Apple ID's", async () => {
    const { seen, fetchImpl } = fake(appleOK("someone-else"));
    expect(await revokeWithCode({ code: "c-1", key, subs: ["001234.abc"], fetchImpl, now })).toEqual({ ok: false, step: "account" });
    expect(seen).toHaveLength(1);
  });
  it("says where Apple refused", async () => {
    const { fetchImpl } = fake({ "https://appleid.apple.com/auth/token": { status: 400, body: { error: "invalid_grant" } } });
    expect(await revokeWithCode({ code: "old", key, subs: ["001234.abc"], fetchImpl, now })).toEqual({ ok: false, step: "token", status: 400 });
  });
});

describe("the function", () => {
  const supabaseUser = (user, status = 200) => ({ "https://ltwvljjfhdtcxhiubdpj.supabase.co/auth/v1/user": { status, body: user } });
  it("revokes for a signed-in account that uses Apple, after asking Supabase who it is", async () => {
    const { seen, fetchImpl } = fake({ ...supabaseUser(appleUser), ...appleOK() });
    const r = await handle(request({ code: "c-1" }), { env, fetchImpl });
    expect(r.status).toBe(200);
    // The public key, not a secret: The Nahwi's Vercel has no Supabase secret (decisions 2026-12-19).
    expect(seen[0].headers).toMatchObject({ apikey: SUPABASE_PUBLISHABLE_KEY, Authorization: "Bearer user-token" });
    expect(seen.at(-1).url).toBe("https://appleid.apple.com/auth/revoke");
  });
  it("needs no Supabase secret, and uses the same public key as the site", () => {
    expect(SUPABASE_PUBLISHABLE_KEY).toBe(SUPABASE_PUBLIC.publishableKey);
    expect(APP_CLIENT_ID).toBe("com.thenahwi.app");
  });
  it("refuses without keys, a token, a code, a valid account or Apple", async () => {
    const { fetchImpl } = fake({ ...supabaseUser(appleUser), ...appleOK() });
    expect((await handle(request({ code: "c" }), { env: {}, fetchImpl })).status).toBe(503);
    expect((await handle(request({ code: "c" }, null), { env, fetchImpl })).status).toBe(401);
    expect((await handle(request({}), { env, fetchImpl })).status).toBe(400);
    const bad = fake({ ...supabaseUser({}, 401), ...appleOK() });
    expect((await handle(request({ code: "c" }), { env, fetchImpl: bad.fetchImpl })).status).toBe(401);
    const google = fake({ ...supabaseUser({ identities: [{ provider: "google", id: "g" }] }), ...appleOK() });
    expect((await handle(request({ code: "c" }), { env, fetchImpl: google.fetchImpl })).status).toBe(403);
    expect(google.seen.some((r) => r.url.includes("appleid"))).toBe(false);
    const other = fake({ ...supabaseUser(appleUser), ...appleOK("someone-else") });
    expect((await handle(request({ code: "c" }), { env, fetchImpl: other.fetchImpl })).status).toBe(409);
  });
});

import { expect, test, type Page, type Route } from "@playwright/test";
import { readFileSync } from "node:fs";
import { ACCOUNTS } from "./flags";
import { SUPABASE, guardSchema, schemaMisses, schemaRefusal, wrongSchema } from "./supabase";

// Accounts (phase 3): signing in with a mailed code or a password, Google's way out and back, and progress kept in
// step with the account, the highest score winning. Supabase is not contacted: every request to it is answered here.

const bundle = JSON.parse(readFileSync(new URL("../packages/content/generated/terms.json", import.meta.url), "utf8"));
const terms: { slug: string }[] = Array.isArray(bundle) ? bundle : bundle.terms;
const [first, second] = terms.map((t) => t.slug);

const user = { id: "11111111-1111-1111-1111-111111111111", aud: "authenticated", role: "authenticated", email: "learner@example.org", app_metadata: { provider: "email" }, user_metadata: {}, created_at: "2026-11-08T12:00:00Z" };
const session = () => ({ access_token: "test-access", refresh_token: "test-refresh", token_type: "bearer", expires_in: 3600, expires_at: Math.floor(Date.now() / 1000) + 3600, user });

type Calls = { path: string; body: unknown }[];

// Every request to the database must name The Nahwi's schema (e2e/supabase.ts): checked after each test.
guardSchema();

type Licence = { starts_at: string; ends_at: string | null; manage_url: string | null; update_url: string | null };

/**
 * Answer Supabase: the account already holds `remote` scores (and `seen` steps); records what the page sends. With
 * `noProfile`, the account has no profile at The Nahwi (one made on The Mantiqi, in the shared project). `mantiqi`:
 * the account's licences at The Mantiqi (public.licences), answered by nahwi.mantiqi_licences(); `noMantiqiFunction`:
 * the project does not have that function yet (PostgREST's 404).
 */
async function fakeSupabase(page: Page, remote: Record<string, number> = {}, seen: string[] = [], opts: { noProfile?: boolean; mantiqi?: Licence[]; noMantiqiFunction?: boolean } = {}) {
  const calls: Calls = [];
  // The account's licences; the access code FRIENDS2026 (any case, spaces or dashes) adds one for 30 days.
  const licences: Licence[] = [];
  await page.route(`${SUPABASE}/**`, async (route: Route) => {
    const req = route.request();
    const url = new URL(req.url());
    let body: unknown = null;
    try { body = req.postDataJSON(); } catch {}
    calls.push({ path: url.pathname, body });
    const miss = wrongSchema(req);
    if (miss) { schemaMisses.push(miss); return route.fulfill(schemaRefusal(miss)); }
    const json = (data: unknown, status = 200) => route.fulfill({ status, contentType: "application/json", body: JSON.stringify(data) });
    switch (url.pathname) {
      case "/auth/v1/otp": return json({});
      case "/auth/v1/resend": return json({});
      // A password: "right password 1" is learner@example.org's.
      case "/auth/v1/token": {
        const b = (body || {}) as { email?: string; password?: string };
        if (url.searchParams.get("grant_type") === "password" && b.email === user.email && b.password === "right password 1") return json(session());
        return json({ error_code: "invalid_credentials", msg: "Invalid login credentials" }, 400);
      }
      // A new account with a password: Supabase mails a code; for an address with an account it answers with no identities.
      case "/auth/v1/signup": {
        const b = (body || {}) as { email?: string };
        return json({ ...user, id: "22222222-2222-2222-2222-222222222222", email: b.email, identities: b.email === user.email ? [] : [{ provider: "email" }] });
      }
      case "/auth/v1/user": {
        if (req.method() !== "PUT") return json(user);
        if ((body as { password?: string })?.password === "right password 1") return json({ error_code: "same_password", msg: "New password should be different from the old password." }, 422);
        return json(user);
      }
      case "/auth/v1/verify": return (body as { token?: string })?.token === "123456" ? json(session()) : json({ code: "otp_expired", msg: "Token has expired or is invalid" }, 403);
      case "/rest/v1/rpc/merge_scores": {
        const incoming = ((body as { incoming?: Record<string, number> })?.incoming) || {};
        const all = { ...remote };
        for (const [k, v] of Object.entries(incoming)) all[k] = Math.max(all[k] ?? 0, v);
        return json(Object.entries(all).map(([key, score]) => ({ key, score })));
      }
      case "/rest/v1/rpc/merge_visited": return json([...new Set([...seen, ...(((body as { incoming?: string[] })?.incoming) || [])])]);
      case "/rest/v1/profiles": return json(req.method() === "GET" && !opts.noProfile ? [{ madrasa: null }] : []);
      case "/rest/v1/licences": return json(licences);
      // One subscription for both sites (decisions 2026-12-19): The Mantiqi's licences, read through The Nahwi's schema.
      case "/rest/v1/rpc/mantiqi_licences":
        if (opts.noMantiqiFunction) return json({ code: "PGRST202", message: "Could not find the function nahwi.mantiqi_licences without parameters in the schema cache" }, 404);
        return json(opts.mantiqi ?? []);
      case "/rest/v1/rpc/redeem_code": {
        const code = String((body as { code?: string })?.code || "").toUpperCase().replace(/[^A-Z0-9]/g, "");
        if (code !== "FRIENDS2026") return json({ ok: false, reason: "unknown" });
        const until = new Date(Date.now() + 30 * 86400e3).toISOString();
        licences.push({ starts_at: new Date(Date.now() - 1000).toISOString(), ends_at: until, manage_url: null, update_url: null });
        return json({ ok: true, until });
      }
      case "/auth/v1/authorize": return route.fulfill({ status: 200, contentType: "text/html", body: "<title>Google</title>" });
      default: return json({}, 404);
    }
  });
  return calls;
}

const scoresOf = (page: Page) => page.evaluate(() => JSON.parse(localStorage.getItem("scores") || "{}"));

test("signing in with the code from the mail saves the progress to the account", async ({ page }) => {
  const calls = await fakeSupabase(page, { [second]: 8 });
  await page.addInitScript((s) => { if (!sessionStorage.getItem("seeded")) { localStorage.setItem("scores", JSON.stringify(s)); sessionStorage.setItem("seeded", "1"); } }, { [first]: 10 });
  await page.goto("/en/account/");
  const box = page.locator("[data-account]");
  await expect(box).toHaveAttribute("data-state", "out");

  await box.locator('[name="email"]').fill("not an address");
  await box.locator("[data-send]").click();
  await expect(box.locator("[data-status]")).toContainText(/valid email/i);

  await box.locator('[name="email"]').fill("learner@example.org");
  await box.locator("[data-send]").click();
  await expect(box).toHaveAttribute("data-state", "code");
  await expect(box.locator("[data-sent-text]")).toContainText("learner@example.org");
  expect(calls.some((c) => c.path === "/auth/v1/otp" && (c.body as { email?: string })?.email === "learner@example.org")).toBe(true);

  await box.locator('[name="code"]').fill("000000");
  await box.locator("[data-verify]").click();
  await expect(box.locator("[data-status]")).toContainText(/not right or has expired/i);

  await box.locator('[name="code"]').fill("123 456");
  await box.locator("[data-verify]").click();
  await expect(box).toHaveAttribute("data-state", "in");
  await expect(box.locator("[data-email]")).toHaveText("learner@example.org");
  await expect(page.locator("html")).toHaveAttribute("data-signed-in", "");
  await expect(box.locator("[data-stat-tests]")).toHaveText("2");
  // The browser sent its score and took the account's: both lessons are now passed here.
  const sent = calls.find((c) => c.path === "/rest/v1/rpc/merge_scores")?.body as { incoming: Record<string, number> };
  expect(sent.incoming[first]).toBe(10);
  expect(await scoresOf(page)).toMatchObject({ [first]: 10, [second]: 8 });

  // Signing out keeps the progress on this device.
  await box.locator("[data-signout]").click();
  await expect(box).toHaveAttribute("data-state", "out");
  await expect(page.locator("html")).not.toHaveAttribute("data-signed-in", /.*/);
  expect(await scoresOf(page)).toMatchObject({ [first]: 10, [second]: 8 });
});

test("signing in with a password, creating an account with one, and setting one when signed in", async ({ page }) => {
  const calls = await fakeSupabase(page);
  await page.goto("/en/account/");
  const box = page.locator("[data-account]");
  await expect(box).toHaveAttribute("data-state", "out");
  // A code by email is the default; the other half of the switch asks for a password.
  await expect(box.locator('[name="password"]')).toBeHidden();
  await box.locator('[data-mode="password"]').click();
  await expect(box.locator('[data-mode="password"]')).toHaveAttribute("aria-pressed", "true");
  await box.locator('[name="email"]').fill("learner@example.org");
  await box.locator('[name="password"]').fill("not the password");
  await box.locator("[data-signin-go]").click();
  await expect(box.locator("[data-status]")).toContainText(/do not match/i);
  await box.locator('[name="password"]').fill("right password 1");
  await box.locator("[data-signin-go]").click();
  await expect(box).toHaveAttribute("data-state", "in");
  expect(calls.some((c) => c.path === "/auth/v1/token")).toBe(true);
  await expect(box.locator('[name="username"]')).toHaveValue("learner@example.org");

  // Signed in, a new password can be set.
  const next = box.locator('[name="new-password"]');
  await next.fill("short");
  await box.locator("[data-password-save]").click();
  await expect(box.locator("[data-password-status]")).toContainText(/8 to 72/);
  await next.fill("right password 1");
  await box.locator("[data-password-save]").click();
  await expect(box.locator("[data-password-status]")).toContainText(/already your password/i);
  await next.fill("a new password 2");
  await box.locator("[data-password-save]").click();
  await expect(box.locator("[data-password-status]")).toContainText(/is saved/i);
  await expect(next).toHaveValue("");

  // Signed out, the choice of a password stays; forgetting it leads to a code.
  await box.locator("[data-signout]").click();
  await expect(box).toHaveAttribute("data-state", "out");
  await expect(box.locator('[name="password"]')).toBeVisible();
  await box.locator("[data-forgot]").click();
  await expect(box.locator('[name="password"]')).toBeHidden();
  await expect(box.locator("[data-status]")).toContainText(/sign in with a code/i);

  // A new account with a password is confirmed with the code from the mail.
  await box.locator('[data-mode="password"]').click();
  await box.locator("[data-to-create]").click();
  await expect(box.locator("[data-signin-go]")).toHaveText(/create account/i);
  await box.locator('[name="email"]').fill("learner@example.org");
  await box.locator('[name="password"]').fill("a fine password");
  await box.locator("[data-signin-go]").click();
  await expect(box.locator("[data-status]")).toContainText(/already has an account/i);
  await box.locator('[name="email"]').fill("new@example.org");
  await box.locator('[name="password"]').fill("short");
  await box.locator("[data-signin-go]").click();
  await expect(box.locator("[data-status]")).toContainText(/8 to 72/);
  await box.locator('[name="password"]').fill("a fine password");
  await box.locator("[data-signin-go]").click();
  await expect(box).toHaveAttribute("data-state", "code");
  await expect(box.locator("[data-sent-text]")).toContainText("new@example.org");
  await box.locator('[name="code"]').fill("123456");
  await box.locator("[data-verify]").click();
  await expect(box).toHaveAttribute("data-state", "in");
});

test("the subscribe window signs in with a password too", async ({ page }) => {
  await fakeSupabase(page);
  await page.route(/paddle\.com/, (r) => r.abort());
  await page.goto("/en/pricing/");
  const opener = page.locator("[data-subscribe]").first();
  test.skip(!(await opener.count()), "checkout is off in this build");
  await opener.click();
  const dialog = page.locator("[data-sub-dialog]");
  await expect(dialog).toBeVisible();
  await dialog.locator('[data-sub-step="plan"] button[type="submit"]').click();
  const signin = dialog.locator('[data-sub-step="signin"]');
  await expect(signin).toBeVisible();
  await signin.locator('[data-mode="password"]').click();
  await signin.locator('[name="email"]').fill("learner@example.org");
  await signin.locator('[name="password"]').fill("not the password");
  await signin.locator("[data-signin-go]").click();
  await expect(dialog.locator("[data-sub-status]")).toContainText(/do not match/i);
});

test("an access code from a link waits for the sign-in and then gives full access", async ({ page }) => {
  const calls = await fakeSupabase(page);
  await page.goto("/en/account/?redeem=friends-2026");
  const box = page.locator("[data-account]");
  await expect(box).toHaveAttribute("data-state", "out");
  await expect(box.locator("[data-redeem-pending]")).toContainText("friends-2026");
  // The code is kept for the session, not in the address.
  expect(new URL(page.url()).search).toBe("");

  await box.locator('[name="email"]').fill("learner@example.org");
  await box.locator("[data-send]").click();
  await box.locator('[name="code"]').fill("123456");
  await box.locator("[data-verify]").click();
  await expect(box).toHaveAttribute("data-state", "in");
  await expect(box.locator("[data-plan]")).toContainText(/free account/i);
  const input = box.locator('[name="redeem"]');
  await expect(input).toHaveValue("friends-2026");

  await input.fill("NOT-A-CODE-9");
  await box.locator("[data-redeem]").click();
  await expect(box.locator("[data-redeem-status]")).toContainText(/not known/i);
  await input.fill("short");
  await box.locator("[data-redeem]").click();
  await expect(box.locator("[data-redeem-status]")).toContainText(/not known/i);
  expect(calls.filter((c) => c.path === "/rest/v1/rpc/redeem_code")).toHaveLength(1);

  await input.fill("friends-2026");
  await box.locator("[data-redeem]").click();
  await expect(box.locator("[data-redeem-status]")).toContainText(/full access until/i);
  await expect(box.locator("[data-plan]")).toContainText(/full access, until/i);
  await expect(input).toHaveValue("");
  expect(await page.evaluate(() => sessionStorage.getItem("nahwi-redeem"))).toBeNull();
});

test("full access bought on either site (kept with The Mantiqi) counts here: the plan, its links and the access", async ({ page }) => {
  const until = new Date(Date.now() + 40 * 86400e3).toISOString();
  const calls = await fakeSupabase(page, {}, [], {
    mantiqi: [{ starts_at: new Date(Date.now() - 86400e3).toISOString(), ends_at: until, manage_url: "https://buyer.paddle.com/subscriptions/sub_1/cancel", update_url: "https://buyer.paddle.com/subscriptions/sub_1/update-payment-method" }],
  });
  await page.goto("/en/account/");
  const box = page.locator("[data-account]");
  await box.locator('[name="email"]').fill("learner@example.org");
  await box.locator("[data-send]").click();
  await box.locator('[name="code"]').fill("123456");
  await box.locator("[data-verify]").click();
  await expect(box).toHaveAttribute("data-state", "in");
  await expect(box.locator("[data-plan]")).toContainText(/full access, until/i);
  await expect(box.locator("[data-plan-manage]")).toHaveAttribute("href", "https://buyer.paddle.com/subscriptions/sub_1/cancel");
  await expect(box.locator("[data-plan-update]")).toHaveAttribute("href", "https://buyer.paddle.com/subscriptions/sub_1/update-payment-method");
  await expect(box.locator("[data-plan-upgrade]")).toBeHidden();
  // The browser keeps the access for the locks (head-study.js), from The Mantiqi's licence.
  await expect.poll(() => page.evaluate(() => JSON.parse(localStorage.getItem("nahwi-access") || "null"))).toEqual({ paid: true, until });
  expect(calls.some((c) => c.path === "/rest/v1/rpc/mantiqi_licences")).toBe(true);
});

test("before the project has The Mantiqi's licences function, The Nahwi's own licences still count", async ({ page }) => {
  await fakeSupabase(page, {}, [], { noMantiqiFunction: true });
  await page.goto("/en/account/?redeem=FRIENDS2026");
  const box = page.locator("[data-account]");
  await box.locator('[name="email"]').fill("learner@example.org");
  await box.locator("[data-send]").click();
  await box.locator('[name="code"]').fill("123456");
  await box.locator("[data-verify]").click();
  await expect(box).toHaveAttribute("data-state", "in");
  await expect(box.locator("[data-plan]")).toContainText(/free account/i);
  await expect.poll(() => page.evaluate(() => JSON.parse(localStorage.getItem("nahwi-access") || "null"))).toEqual({ paid: false, until: null });
  await box.locator("[data-redeem]").click();
  await expect(box.locator("[data-plan]")).toContainText(/full access, until/i);
});

test("Google sign-in leaves for Supabase and asks to come back to the account page", async ({ page }) => {
  await fakeSupabase(page);
  await page.goto("/en/account/");
  const go = page.waitForRequest((r) => r.url().startsWith(`${SUPABASE}/auth/v1/authorize`));
  await page.locator("[data-google]").click();
  const url = new URL((await go).url());
  expect(url.searchParams.get("provider")).toBe("google");
  expect(url.searchParams.get("redirect_to")).toMatch(/\/en\/account\/$/);
});

test("a link that cannot be used here says so and offers the form", async ({ page }) => {
  await fakeSupabase(page);
  await page.goto("/en/account/?error=access_denied&error_description=expired");
  await expect(page.locator("[data-account]")).toHaveAttribute("data-state", "out");
  await expect(page.locator("[data-status]")).toContainText(/could not be used here/i);
  await expect(page).toHaveURL(/\/en\/account\/$/);
});

test("on any page, a signed-in reader's progress is merged with the account's", async ({ page }) => {
  const calls = await fakeSupabase(page, { [second]: 9 }, ["seen-elsewhere"]);
  await page.addInitScript((s) => {
    if (sessionStorage.getItem("seeded")) return;
    localStorage.setItem("nahwi-auth", JSON.stringify(s));
    localStorage.setItem("scores", JSON.stringify({}));
    sessionStorage.setItem("seeded", "1");
  }, session());
  await page.goto(`/en/terms/${first}/`);
  await expect(page.locator("html")).toHaveAttribute("data-signed-in", "");
  await expect.poll(() => scoresOf(page)).toMatchObject({ [second]: 9 });
  const visited = await page.evaluate(() => JSON.parse(localStorage.getItem("visited") || "[]"));
  expect(visited).toContain("seen-elsewhere");

  // A finished test is saved straight away (the merge on loading the page may still be on its way, so look for the
  // call that carries the new score rather than counting calls).
  await page.locator(".term-quiz [data-quiz-go]").click();
  const questions = page.locator(".term-quiz .question:not([hidden])");
  for (let k = 0; k < (await questions.count()); k++) {
    const q = questions.nth(k);
    await q.locator(`.option[data-index="${await q.getAttribute("data-answer")}"]`).click();
  }
  await expect.poll(() => calls.filter((c) => c.path === "/rest/v1/rpc/merge_scores")
    .map((c) => (c.body as { incoming: Record<string, number> }).incoming[first]).at(-1)).toBe(10);
});

test("an account without a profile at The Nahwi (made on The Mantiqi) still keeps its progress in step", async ({ page }) => {
  const calls = await fakeSupabase(page, { [second]: 7 }, [], { noProfile: true });
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(String(e)));
  await page.addInitScript((s) => {
    if (sessionStorage.getItem("seeded")) return;
    localStorage.setItem("nahwi-auth", JSON.stringify(s));
    localStorage.setItem("scores", JSON.stringify({}));
    localStorage.setItem("madrasa", "indian");
    sessionStorage.setItem("seeded", "1");
  }, session());
  await page.goto(`/en/terms/${first}/`);
  await expect.poll(() => scoresOf(page)).toMatchObject({ [second]: 7 });
  // The path chosen in this browser is offered to the account as usual; the database keeps it once the profile exists.
  await expect.poll(() => calls.some((c) => c.path === "/rest/v1/profiles" && (c.body as { madrasa?: string })?.madrasa === "indian")).toBe(true);
  expect(await page.evaluate(() => localStorage.getItem("madrasa"))).toBe("indian");
  expect(errors).toEqual([]);
});

test("readers without an account do not load the account code", async ({ page }) => {
  const calls = await fakeSupabase(page);
  const scripts: string[] = [];
  page.on("request", (r) => { if (r.resourceType() === "script") scripts.push(r.url()); });
  await page.goto(`/en/terms/${first}/`);
  await page.waitForLoadState("networkidle");
  expect(scripts.some((u) => /account-sync/.test(u))).toBe(false);
  expect(calls).toEqual([]);
});

test("the page on deleting an account, which Google Play links to, opens without signing in and has both parts", async ({ page }) => {
  await page.goto("/en/delete-account/");
  await expect(page.locator("h1")).toHaveText("Delete your account");
  await expect(page.locator("#account")).toBeVisible();
  await expect(page.locator("#data")).toBeVisible();
  // It names the apps and their developer, as Google Play asks.
  await expect(page.locator("main")).toContainText("AQLI Soft");
  await expect(page.locator("main")).toContainText("Android on Google Play");
  await expect(page.locator('ol a[href="/en/account/"]')).toHaveText("thenahwi.com/en/account/");
  // The steps name the buttons as the account page and a message under a lesson label them.
  await expect(page.locator("main")).toContainText("“Delete my account”, then “Delete for good”");
  await expect(page.locator("main")).toContainText("“Delete” under your message, then “Delete for good?”");
  await expect(page.locator("main")).not.toContainText("{");
  // One account for The Nahwi and The Mantiqi (the shared Supabase project): deleting it here deletes it there too.
  await expect(page.locator("#shared")).toContainText("One account for both sites");
  await expect(page.locator("#shared")).toContainText("deletes it on The Mantiqi too");
  await expect(page.locator("#shared")).toContainText("themantiqi.com");
  // In another language, in that language.
  await page.goto("/nl/delete-account/");
  await expect(page.locator("h1")).toHaveText("Je account verwijderen");
  await expect(page.locator("main")).toContainText("“Mijn account verwijderen” en daarna “Voorgoed verwijderen”");
  // The privacy page links to it only while accounts are on, like the rest of what it says about accounts.
  await page.goto("/en/privacy/");
  const link = page.locator('a[href="/en/delete-account/"]');
  if (ACCOUNTS) await expect(link).toHaveText("Delete your account");
  else await expect(link).toHaveCount(0);
});

test("the privacy page says that an account keeps the hearts only while accounts are on", async ({ page }) => {
  await page.goto("/en/privacy/");
  const legal = page.locator("article.legal");
  await expect(legal).toContainText("Your hearts (how many tests you can take now");
  if (ACCOUNTS) await expect(legal).toContainText("With an account your hearts are also kept with it");
  else await expect(legal).not.toContainText("With an account");
  // With accounts on it also says that the account is shared with The Mantiqi, and deleted on both.
  if (ACCOUNTS) await expect(legal).toContainText("One account for both sites");
  else await expect(legal).not.toContainText("One account for both sites");
  // One subscription for both sites (2026-12-19): full access is read from The Mantiqi, and the page says so.
  if (ACCOUNTS) await expect(legal).toContainText("Full access is the exception: one subscription covers both sites and is kept with The Mantiqi");
});

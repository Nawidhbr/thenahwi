import { createHmac } from "node:crypto";
import { readFileSync, readdirSync } from "node:fs";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { SCHEMA_HEADERS, SUPABASE_PUBLIC } from "../src/config/supabase-public";
import { POST as paddle } from "../../../api/paddle.js";
import { POST as revenuecat } from "../../../api/revenuecat.js";

// The Nahwi in The Mantiqi's Supabase project (decisions 2026-12-18): its data is in the schema nahwi, made by
// supabase/nahwi-schema.sql from the migrations, and every request to the database must name that schema, or it would
// reach The Mantiqi's tables in public. The SQL itself is tested on PostgreSQL by supabase/tests/nahwi/run.sh.

const root = new URL("../../../", import.meta.url);
const read = (path: string) => readFileSync(new URL(path, root), "utf8");
const migrations = readdirSync(new URL("supabase/migrations/", root)).filter((f) => f.endsWith(".sql")).sort()
  .map((f) => read(`supabase/migrations/${f}`));
/** A SQL file without its comments (-- to the end of the line). */
const code = (sql: string) => sql.replace(/--[^\n]*/g, "");
const schemaFile = read("supabase/nahwi-schema.sql");
const schemaCode = code(schemaFile);

describe("supabase/nahwi-schema.sql", () => {
  it("makes every table, function, view, policy, index and column of the migrations in nahwi", () => {
    const wanted = new Set<string>();
    for (const m of migrations.map(code)) {
      for (const [, name] of m.matchAll(/create table (?:if not exists )?public\.(\w+)/g)) wanted.add(`create table if not exists nahwi.${name}`);
      for (const [, name] of m.matchAll(/create (?:or replace )?function public\.(\w+)/g)) wanted.add(`create or replace function nahwi.${name}(`);
      for (const [, name] of m.matchAll(/create (?:or replace )?view public\.(\w+)/g)) wanted.add(`create or replace view nahwi.${name}`);
      for (const [, policy, table] of m.matchAll(/create policy ("[^"]+") on public\.(\w+)/g)) wanted.add(`create policy ${policy} on nahwi.${table}`);
      for (const [, index, table] of m.matchAll(/create index if not exists (\w+) on public\.(\w+)/g)) wanted.add(`create index if not exists ${index} on nahwi.${table}`);
      for (const [, table, column] of m.matchAll(/alter table public\.(\w+)\s+add column if not exists (\w+)/g)) wanted.add(`alter table nahwi.${table} add column if not exists ${column}`);
      for (const [, column] of m.matchAll(/,\s*add column if not exists (\w+)/g)) wanted.add(`add column if not exists ${column}`);
      for (const [, name] of m.matchAll(/create trigger (\w+) before insert on public\.(\w+)/g)) wanted.add(`create trigger ${name} before insert on nahwi.`);
    }
    expect(wanted.size).toBeGreaterThan(40);
    const flat = schemaCode.replace(/\s+/g, " ");
    const missing = [...wanted].filter((w) => !flat.includes(w.replace(/\s+/g, " ")));
    expect(missing).toEqual([]);
  });

  it("names nothing of The Mantiqi's schema but its licences, read in one function (one subscription, 2026-12-19)", () => {
    expect(schemaCode.match(/\bpublic\.\w+/g) ?? []).toEqual(["public.licences"]);
    // Only in the body of nahwi.mantiqi_licences(), which is stable, runs as its owner with an empty search path and
    // returns the reader's own rows, four columns; nothing in it writes.
    const fn = /create or replace function nahwi\.mantiqi_licences\(\)\s+returns table \(starts_at timestamptz, ends_at timestamptz, manage_url text, update_url text\)\s+language sql stable security definer set search_path = '' as \$\$([^$]*)\$\$/.exec(schemaCode);
    expect(fn, "nahwi.mantiqi_licences() as written").not.toBeNull();
    expect(fn![1]).toMatch(/from public\.licences l\s+where l\.user_id = auth\.uid\(\)/);
    expect(fn![1]).not.toMatch(/\b(insert|update|delete|truncate|alter|drop)\b/i);
    expect(schemaCode).toMatch(/revoke all on function nahwi\.mantiqi_licences\(\) from public, anon;\s+grant execute on function nahwi\.mantiqi_licences\(\) to authenticated, service_role;/);
  });

  it("holds every migration of The Nahwi's own (supabase/nahwi-migrations/) word for word", () => {
    const own = readdirSync(new URL("supabase/nahwi-migrations/", root)).filter((f) => f.endsWith(".sql")).sort();
    expect(own.length).toBeGreaterThan(0);
    const flat = (s: string) => s.replace(/\s+/g, " ").trim();
    for (const f of own) {
      const body = code(read(`supabase/nahwi-migrations/${f}`));
      // The statements between its own begin and the reload: the same in the schema file, which has one transaction.
      const statements = /begin;([^]*?)notify pgrst, 'reload schema';\s*commit;/.exec(body);
      expect(statements, f).not.toBeNull();
      expect(flat(schemaCode), f).toContain(flat(statements![1]));
    }
  });

  it("touches auth.users only with a trigger of its own, made once, never dropped or replaced", () => {
    const onAuth = [...schemaCode.matchAll(/[^;]*\bauth\.users\b[^;]*/g)].map((m) => m[0].replace(/\s+/g, " ").trim());
    // References (on delete cascade), the backfill and the checks read auth.users; only one statement changes it.
    const changes = onAuth.filter((s) => /\b(create|drop|alter)\b[^]*\btrigger\b|\balter table auth\.|\bdrop\b/i.test(s) && !/references auth\.users/.test(s));
    expect(changes).toHaveLength(1);
    expect(changes[0]).toMatch(/create trigger on_auth_user_created_nahwi after insert on auth\.users for each row execute function nahwi\.handle_new_user\(\)/);
    expect(schemaCode).toMatch(/if not exists \(select 1 from pg_trigger where tgrelid = 'auth\.users'::regclass and tgname = 'on_auth_user_created_nahwi'\)/);
    expect(schemaCode).not.toMatch(/\bon_auth_user_created\b(?!_nahwi)/);
    expect(schemaCode).not.toMatch(/\bdrop trigger[^;]*auth\./);
  });

  it("makes a profile at The Nahwi without ever stopping a sign-up, and gives the accounts made before one", () => {
    expect(schemaCode).toMatch(/insert into nahwi\.profiles \(id\) values \(new\.id\) on conflict \(id\) do nothing;\s+return new;\s+exception when others then/);
    expect(schemaCode).toMatch(/insert into nahwi\.profiles \(id\) select u\.id from auth\.users u on conflict \(id\) do nothing;/);
  });

  it("runs as one transaction, grants the API roles the schema, and reloads the Data API", () => {
    expect(schemaCode.trim().startsWith("begin;")).toBe(true);
    expect(schemaCode).toMatch(/grant usage on schema nahwi to anon, authenticated, service_role;/);
    expect(schemaCode).toMatch(/notify pgrst, 'reload schema';\s+commit;/);
  });
});

describe("every request names The Nahwi's schema", () => {
  it("the browser's client reads and writes nahwi", () => {
    expect(SUPABASE_PUBLIC.schema).toBe("nahwi");
    expect(read("apps/web/src/lib/supabase-client.ts")).toMatch(/db: \{ schema: SUPABASE_PUBLIC\.schema \}/);
    expect(SCHEMA_HEADERS).toEqual({ "Accept-Profile": "nahwi", "Content-Profile": "nahwi" });
  });

  it("the plain requests of the comments send the schema headers", () => {
    const src = read("apps/web/src/scripts/lesson-comments.ts");
    const requests = [...src.matchAll(/await fetch\([^;]*;/gs)].map((m) => m[0]);
    expect(requests.length).toBe(2);
    for (const r of requests) expect(r).toContain("...SCHEMA_HEADERS");
  });

  it("no placeholder is left, and the CSP lets the browser reach the project", () => {
    for (const path of ["api/_signin.js", "api/paddle.js", "api/revenuecat.js", "scripts/check-payments.mjs", "vercel.json"]) {
      expect(read(path), path).not.toContain("replace-with-the-nahwi-project");
    }
    expect(read("vercel.json")).toMatch(new RegExp(`connect-src [^;"]*${SUPABASE_PUBLIC.url.replace(/\./g, "\\.")}`));
  });

  describe("the webhooks", () => {
    type Sent = { url: string; method: string; headers: Record<string, string>; body: unknown };
    let sent: Sent[];
    let answer: () => Response;
    beforeEach(() => {
      sent = [];
      answer = () => new Response(null, { status: 201 });
      vi.stubEnv("PADDLE_WEBHOOK_SECRET", "pdl_ntfset_test_secret");
      vi.stubEnv("REVENUECAT_WEBHOOK_AUTH", "rc-test-secret");
      vi.stubEnv("SUPABASE_SERVICE_ROLE_KEY", "sb_secret_test");
      vi.stubGlobal("fetch", async (url: string, init: RequestInit) => {
        sent.push({ url, method: init.method ?? "GET", headers: init.headers as Record<string, string>, body: init.body ? JSON.parse(String(init.body)) : null });
        return answer();
      });
      vi.spyOn(console, "log").mockImplementation(() => {});
      vi.spyOn(console, "warn").mockImplementation(() => {});
      vi.spyOn(console, "error").mockImplementation(() => {});
    });
    afterEach(() => { vi.unstubAllEnvs(); vi.unstubAllGlobals(); vi.restoreAllMocks(); });

    const user = "11111111-1111-1111-1111-111111111111";
    const fromPaddle = (event: unknown) => {
      const body = JSON.stringify(event);
      const ts = Math.floor(Date.now() / 1000);
      const h1 = createHmac("sha256", "pdl_ntfset_test_secret").update(`${ts}:${body}`).digest("hex");
      return paddle(new Request("https://thenahwi.com/api/paddle/", { method: "POST", headers: { "paddle-signature": `ts=${ts};h1=${h1}` }, body }));
    };
    const inNahwi = (s: Sent) => {
      expect(new URL(s.url).origin).toBe(SUPABASE_PUBLIC.url);
      expect(s.headers["Content-Profile"]).toBe("nahwi");
      expect(s.headers["Accept-Profile"]).toBe("nahwi");
    };

    it("Paddle writes a subscription's licence into nahwi", async () => {
      const r = await fromPaddle({
        event_type: "subscription.created",
        data: {
          id: "sub_01", status: "active", custom_data: { user_id: user }, started_at: "2026-11-01T10:00:00Z",
          current_billing_period: { starts_at: "2026-11-01T10:00:00Z", ends_at: "2099-12-01T10:00:00Z" },
          items: [{ price: { id: "pri_month" }, quantity: 1 }],
        },
      });
      expect(r.status).toBe(200);
      expect(sent).toHaveLength(1);
      inNahwi(sent[0]);
      expect(sent[0].url).toBe(`${SUPABASE_PUBLIC.url}/rest/v1/licences?on_conflict=provider_id`);
    });

    it("Paddle's hearts refill is an upsert on the profile, so an account without one at The Nahwi gets it", async () => {
      const r = await fromPaddle({ event_type: "transaction.completed", data: { custom_data: { user_id: user, kind: "hearts" } } });
      expect(r.status).toBe(200);
      inNahwi(sent[0]);
      expect(sent[0]).toMatchObject({ url: `${SUPABASE_PUBLIC.url}/rest/v1/profiles?on_conflict=id`, method: "POST", body: { id: user, hearts: { n: 5 } } });
      expect(sent[0].headers.Prefer).toContain("resolution=merge-duplicates");
    });

    it("a refill for an account deleted before the payment arrived is not tried again", async () => {
      answer = () => new Response(JSON.stringify({ code: "23503", message: "insert or update on table \"profiles\" violates foreign key constraint" }), { status: 409 });
      const r = await fromPaddle({ event_type: "transaction.completed", data: { custom_data: { user_id: user, kind: "hearts" } } });
      expect(r.status).toBe(200);
      expect(await r.json()).toMatchObject({ ok: true, kept: false });
      answer = () => new Response("{}", { status: 500 });
      expect((await fromPaddle({ event_type: "transaction.completed", data: { custom_data: { user_id: user, kind: "hearts" } } })).status).toBe(500);
    });

    it("Paddle's refund ends the licence in nahwi", async () => {
      await fromPaddle({ event_type: "adjustment.updated", data: { action: "refund", status: "approved", transaction_id: "txn_1" } });
      inNahwi(sent[0]);
      expect(sent[0].method).toBe("PATCH");
    });

    it("RevenueCat writes Apple's licences, and moves them on a transfer, in nahwi", async () => {
      const send = (event: unknown) => revenuecat(new Request("https://thenahwi.com/api/revenuecat/", {
        method: "POST", headers: { authorization: "Bearer rc-test-secret" }, body: JSON.stringify({ api_version: "1.0", event }),
      }));
      const r = await send({
        type: "INITIAL_PURCHASE", store: "APP_STORE", environment: "PRODUCTION", app_user_id: user, original_app_user_id: user,
        aliases: [user], product_id: "com.thenahwi.full.monthly", period_type: "NORMAL", purchased_at_ms: Date.now() - 60_000,
        expiration_at_ms: Date.now() + 30 * 86_400_000, transaction_id: "2000000111", original_transaction_id: "2000000100",
      });
      expect(r.status).toBe(200);
      await send({ type: "TRANSFER", transferred_from: [user], transferred_to: ["22222222-2222-2222-2222-222222222222"] });
      expect(sent).toHaveLength(2);
      for (const s of sent) inNahwi(s);
      expect(sent.map((s) => s.method)).toEqual(["POST", "PATCH"]);
    });
  });
});

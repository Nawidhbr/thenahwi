import { expect, test, type Request } from "@playwright/test";
import { SUPABASE_PUBLIC } from "../apps/web/src/config/supabase-public";

// Supabase as the specs answer it (account, app-ios, comments): nothing is sent to the real project. The project is The
// Mantiqi's, shared (decisions 2026-12-18), with The Nahwi's data in the schema `nahwi`; a request to the REST API that
// does not name that schema would reach The Mantiqi's tables. So every fake refuses such a request (406, as PostgREST
// answers an unknown schema), notes it, and the spec fails after the test if there was one (`schemaMisses`).

/** The project's address, from the site's own config. */
export const SUPABASE = SUPABASE_PUBLIC.url;

/**
 * Why a request to the REST API (/rest/v1/…) does not reach The Nahwi's schema, or null when it does (or is no such
 * request). Reads name it in Accept-Profile, writes and functions in Content-Profile, as supabase-js does with
 * `db: { schema }`.
 */
export function wrongSchema(req: Request): string | null {
  const url = new URL(req.url());
  if (!url.pathname.startsWith("/rest/v1/") || req.method() === "OPTIONS") return null;
  const header = req.method() === "GET" || req.method() === "HEAD" ? "accept-profile" : "content-profile";
  const given = req.headers()[header];
  return given === SUPABASE_PUBLIC.schema ? null : `${req.method()} ${url.pathname} with ${header}: ${given ?? "(none)"}`;
}

/** The requests of the current test that missed the schema (each fake adds to it; `guardSchema` checks it). */
export const schemaMisses: string[] = [];

/** In a spec that fakes Supabase: after every test, no request may have missed The Nahwi's schema. */
export function guardSchema() {
  test.beforeEach(() => { schemaMisses.length = 0; });
  test.afterEach(() => { expect(schemaMisses, "requests that would reach The Mantiqi's tables").toEqual([]); });
}

/** PostgREST's answer to a schema it does not serve. */
export const schemaRefusal = (why: string) => ({
  status: 406,
  contentType: "application/json",
  headers: { "access-control-allow-origin": "*" },
  body: JSON.stringify({ code: "PGRST106", message: `The schema must be ${SUPABASE_PUBLIC.schema}: ${why}` }),
});

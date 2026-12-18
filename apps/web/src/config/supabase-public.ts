/**
 * The Supabase project's public address and publishable key (EU, Frankfurt). Both are public by design: row-level
 * security in the database guards every row (supabase/nahwi-schema.sql). Kept in a file of its own, without
 * process.env, so that browser code (lib/supabase-client.ts) can import it; config/site.ts re-exports it as SUPABASE.
 *
 * The project is The Mantiqi's, shared (decisions 2026-12-18): one account for both sites, and The Nahwi's data in
 * the schema `nahwi`, beside The Mantiqi's in `public`. Every request to the database names that schema: supabase-js
 * with `db: { schema }`, a plain request with the headers Accept-Profile (reads) and Content-Profile (writes and
 * functions). A request without them would reach The Mantiqi's data.
 */
export const SUPABASE_PUBLIC = {
  url: "https://ltwvljjfhdtcxhiubdpj.supabase.co",
  publishableKey: "sb_publishable_id7KyJZR9mFWh8mtO8nZyA_DLLuwzk6",
  schema: "nahwi",
} as const;

/** The headers that point a plain request to the REST API (/rest/v1/…) at The Nahwi's schema. */
export const SCHEMA_HEADERS = {
  "Accept-Profile": SUPABASE_PUBLIC.schema,
  "Content-Profile": SUPABASE_PUBLIC.schema,
} as const;

/** Where supabase-js keeps the session in localStorage; a page loads the account code only when this key is there. */
export const AUTH_STORAGE_KEY = "nahwi-auth";

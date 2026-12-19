// The account's licences, read for full access (config/pricing.ts) by the account sync and the account page. One
// subscription covers The Nahwi and The Mantiqi (decisions 2026-12-19): every subscription is sold through The
// Mantiqi's Paddle account and kept in The Mantiqi's licences (public.licences), which The Nahwi reads through
// nahwi.mantiqi_licences() (supabase/nahwi-migrations/20261219120000_mantiqi_licences.sql), the reader's own rows only;
// its own nahwi.licences keep The Nahwi's access codes and staff licences. Both requests name the schema nahwi.
import { supabase } from "./supabase-client";
import { joinLicences } from "./sync-merge.js";

export type LicenceRow = { starts_at: string; ends_at: string | null; manage_url: string | null; update_url: string | null };

/**
 * Both lists as one, the newest end first (joinLicences). An error only when The Nahwi's own cannot be read; The
 * Mantiqi's are left out while they cannot be (before the function is made in the project, or offline).
 */
export async function readLicences(): Promise<{ data: LicenceRow[] | null; error: unknown }> {
  const [own, mantiqi] = await Promise.all([
    supabase.from("licences").select("starts_at, ends_at, manage_url, update_url"),
    supabase.rpc("mantiqi_licences"),
  ]);
  if (own.error) return { data: null, error: own.error };
  return { data: joinLicences(own.data, mantiqi.error ? null : mantiqi.data) as LicenceRow[], error: null };
}

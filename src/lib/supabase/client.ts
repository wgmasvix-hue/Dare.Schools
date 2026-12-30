import { createBrowserClient } from "@supabase/ssr";
import { accountsEnabled } from "@/lib/accounts";

let client: ReturnType<typeof createBrowserClient> | undefined;
export function getSupabaseBrowserClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!accountsEnabled || !url || !key) return null;
  client ??= createBrowserClient(url, key);
  return client;
}

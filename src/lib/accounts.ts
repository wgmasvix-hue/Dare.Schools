// Accounts, lessons and classes need Supabase. Until it is configured, pages say so up front instead of failing later.
export const accountsEnabled = Boolean(process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY);

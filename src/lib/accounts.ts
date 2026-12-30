// Accounts, teacher lessons and live classes stay closed until the checklist in README.md ("Before opening accounts") is done.
// Connecting a database is not enough: someone must also set NEXT_PUBLIC_CHILD_SAFETY_CHECKED to "yes".
export const accountsEnabled = process.env.NEXT_PUBLIC_CHILD_SAFETY_CHECKED === "yes"
  && Boolean(process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY);

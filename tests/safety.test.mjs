import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { test } from "node:test";

const root = new URL("../", import.meta.url);
const read = (path) => readFileSync(new URL(path, root), "utf8");

// Look at a website carefully before adding it here: children will open it.
const APPROVED_SITES = [
  "www.gutenberg.org", "librivox.org", "www.cambridgeinternational.org",
  "www.africanstorybook.org", "bookdash.org", "www.siyavula.com", "openstax.org", "phet.colorado.edu",
];

test("books only open on approved websites", () => {
  for (const book of JSON.parse(read("src/data/books.json"))) {
    for (const link of [book.read, book.listen].filter((item) => item?.startsWith("http"))) {
      assert.ok(APPROVED_SITES.includes(new URL(link).hostname), `${book.title} opens ${new URL(link).hostname}, which is not approved`);
    }
  }
});

test("no page links to Bernice, which is only for adults", () => {
  for (const file of readdirSync(new URL("src", root), { recursive: true }).filter((name) => /\.(tsx?|css)$/.test(name))) {
    assert.ok(!read(`src/${file}`).includes("bernice.dare.co.zw"), `src/${file} links to Bernice`);
  }
});

test("accounts stay closed when only the database is connected", async () => {
  process.env.NEXT_PUBLIC_SUPABASE_URL = "https://db.test";
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY = "key";
  const { accountsEnabled } = await import("../src/lib/accounts.ts");
  assert.equal(accountsEnabled, false);
});

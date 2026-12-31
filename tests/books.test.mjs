import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { test } from "node:test";
import { AUDIOBOOKS, findBooks, libraryHref, listeningTime, openShelves, SHELVES } from "../src/lib/catalogue.ts";

const root = new URL("../", import.meta.url);
const books = JSON.parse(readFileSync(new URL("src/data/books.json", root), "utf8"));
const titles = (filters) => findBooks(books, filters).map((book) => book.title);

test("every book in books.json is complete", () => {
  assert.equal(new Set(books.map((book) => book.id)).size, books.length, "two books share an id");
  const known = new Set(["id", "title", "lang", "authors", "year", "shelf", "about", "from", "note", "read", "listen", "listenMinutes"]);
  for (const book of books) {
    const where = `book "${book.title ?? book.id}"`;
    for (const key of ["id", "title", "authors", "shelf", "about"]) assert.ok(typeof book[key] === "string" && book[key].trim(), `${where} needs "${key}"`);
    for (const key of Object.keys(book)) assert.ok(known.has(key), `${where} has an unknown detail "${key}"`);
    assert.ok(SHELVES.some((shelf) => shelf.slug === book.shelf), `${where} is on an unknown shelf`);
    assert.ok(book.from === undefined || ["Form 1", "Form 2", "Form 3", "Form 4", "Form 5"].includes(book.from), `${where} has an unknown "from"`);
    assert.equal(book.shelf === "shona-ndebele", ["sn", "nd"].includes(book.lang), `${where} needs "lang": "sn" or "nd" on the ChiShona and isiNdebele shelf`);
    assert.ok(book.read || book.listen, `${where} needs a "read" or "listen" link`);
    for (const link of [book.read, book.listen].filter(Boolean)) {
      if (link.startsWith("/")) assert.ok(existsSync(new URL(`public${link}`, root)), `${where}: public${link} is missing`);
      else assert.ok(link.startsWith("https://"), `${where}: links start with https:// or /`);
    }
  }
});

test("shelves with nothing on them are hidden", () => {
  const book = { id: "1", title: "T", authors: "A", about: "B", shelf: "stories", read: "https://x.test" };
  assert.deepEqual(openShelves([book]).map((shelf) => shelf.slug), ["stories"]);
  assert.deepEqual(openShelves([{ ...book, shelf: "past-papers", listen: "https://x.test" }]).map((shelf) => shelf.slug), ["past-papers", AUDIOBOOKS.slug]);
  for (const shelf of openShelves(books)) assert.ok(findBooks(books, { shelf: shelf.slug }).length > 0, shelf.name);
});

test("search ignores case, accents and punctuation, and needs every word", () => {
  assert.deepEqual(titles({ query: "bronte EYRE" }), ["Jane Eyre"]);
  assert.deepEqual(titles({ query: "dolls house" }), ["A Doll’s House"]);
  assert.deepEqual(titles({ query: "jane zzz" }), []);
  assert.equal(titles({ query: " ( " }).length, books.length);
});

test("a search for a language finds its stories", () => {
  const languages = (query) => [...new Set(findBooks(books, { query }).map((book) => book.lang))];
  assert.deepEqual(languages("Shona"), ["sn"]);
  assert.deepEqual(languages("Ndebele"), ["nd"]);
  assert.deepEqual(languages("shona stories"), ["sn"]);
});

test("title matches come first", () => {
  const book = { id: "1", authors: "A", shelf: "stories", read: "https://x.test" };
  assert.deepEqual(findBooks([{ ...book, title: "One", about: "candle" }, { ...book, id: "2", title: "Candle", about: "two" }], { query: "candle" }).map((item) => item.id), ["2", "1"]);
});

test("the primary filter hides books marked for older learners", () => {
  const primary = findBooks(books, { primary: true });
  assert.ok(primary.length > 0 && primary.every((book) => !book.from));
});

test("links and listening times are written correctly", () => {
  assert.equal(libraryHref({}), "/library");
  assert.equal(libraryHref({ query: "a&b", shelf: "stories", primary: true }), "/library?q=a%26b&type=stories&primary=1");
  assert.equal(listeningTime(45), "45 min");
  assert.equal(listeningTime(135), "2 h 15 min");
});

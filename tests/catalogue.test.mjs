import assert from "node:assert/strict";
import { test } from "node:test";
import { buildDSpaceQuery, cleanWords, findSubject, libraryHref, parseDSpaceResults } from "../src/lib/catalogue.ts";

test("an empty search matches everything", () => {
  assert.equal(buildDSpaceQuery({}), "*");
  assert.equal(buildDSpaceQuery({ query: " ( " }), "*");
});

test("filters are exact phrases combined with AND", () => {
  assert.equal(
    buildDSpaceQuery({ query: "algebra", subject: "Mathematics", level: "Form 2" }),
    '(algebra) AND ("Mathematics" OR "Maths") AND ("Form 2")',
  );
});

test("unknown filters are ignored", () => {
  assert.equal(buildDSpaceQuery({ level: 'x" OR *', kind: "nope" }), "*");
});

test("Solr syntax is removed but letters from any language stay", () => {
  assert.equal(cleanWords('maths (form:2) AND "sets"*'), "maths form 2 and sets");
  assert.equal(cleanWords("n’anga élève"), "n’anga élève");
});

test("library links round-trip and old subject names still work", () => {
  const href = libraryHref({ query: "a&b", subject: "Heritage & History", kind: "past-papers" }, 1);
  const params = new URL(href, "https://x.test").searchParams;
  assert.equal(params.get("q"), "a&b");
  assert.equal(findSubject(params.get("subject")), "Heritage & History");
  assert.equal(params.get("page"), "2");
  assert.equal(findSubject("History"), "Heritage & History");
});

test("reads nested DSpace items and totals", () => {
  const item = { uuid: "abc", metadata: { "dc.title": [{ value: "Algebra" }], "dc.contributor.author": [{ value: "A" }, { value: "B" }] } };
  const parsed = parseDSpaceResults({ _embedded: { searchResult: { page: { totalElements: 30, totalPages: 3 }, _embedded: { objects: [{ _embedded: { indexableObject: item } }] } } } });
  assert.equal(parsed.total, 30);
  assert.equal(parsed.totalPages, 3);
  assert.equal(parsed.results[0].title, "Algebra");
  assert.equal(parsed.results[0].authors, "A; B");
  assert.equal(parsed.results[0].recordUrl, "https://library.dare.co.zw/items/abc");
});

test("an unexpected response is an error, not an empty library", () => {
  assert.throws(() => parseDSpaceResults({}));
});

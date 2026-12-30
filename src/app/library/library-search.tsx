"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { FormEvent, useEffect, useState } from "react";
import BookCard from "../components/book-card";
import {
  ALL_LEVELS, ALL_SUBJECTS, LEVELS, RESOURCE_KINDS, SUBJECTS,
  findKind, findLevel, findSubject, libraryHref, type Resource,
} from "@/lib/catalogue";
import { useSavedBooks } from "@/lib/device-store";

type Outcome = { key: string; results: Resource[]; total: number; totalPages: number; error: string };

export default function LibrarySearch() {
  const router = useRouter();
  const params = useSearchParams();
  const { books } = useSavedBooks();

  // The address bar is the single source of truth, so Back, refresh and shared links all work.
  const query = params.get("q") ?? "";
  const level = findLevel(params.get("level"));
  const subject = findSubject(params.get("subject"));
  const kind = findKind(params.get("type"));
  const page = Math.max(0, (Math.trunc(Number(params.get("page"))) || 1) - 1);
  const filters = { query, level, subject, kind };

  const [attempt, setAttempt] = useState(0);
  const [outcome, setOutcome] = useState<Outcome | null>(null);
  const request = new URLSearchParams({ q: query, level, subject, type: kind, page: String(page) }).toString();
  const key = `${request}#${attempt}`;
  const loading = outcome?.key !== key;

  useEffect(() => {
    const controller = new AbortController();
    (async () => {
      try {
        const response = await fetch(`/api/library?${request}`, { signal: controller.signal });
        const data = await response.json();
        if (!response.ok) throw new Error(data.error);
        setOutcome({ key, results: data.results, total: data.total, totalPages: data.totalPages, error: "" });
      } catch (cause) {
        if (controller.signal.aborted) return;
        const error = !navigator.onLine
          ? "You are offline. Your saved books are still listed on your bookshelf."
          : cause instanceof Error && !(cause instanceof TypeError) && !(cause instanceof SyntaxError) && cause.message
            ? cause.message
            : "The library could not be reached. Please try again.";
        setOutcome({ key, results: [], total: 0, totalPages: 1, error });
      }
    })();
    return () => controller.abort();
  }, [request, key]);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const words = String(new FormData(event.currentTarget).get("q") ?? "");
    router.push(libraryHref({ ...filters, query: words }));
  }

  const kindName = RESOURCE_KINDS.find((item) => item.slug === kind)?.name;
  const active = [
    query && { label: `“${query}”`, href: libraryHref({ ...filters, query: "" }) },
    kindName && { label: kindName, href: libraryHref({ ...filters, kind: "" }) },
    level && { label: level, href: libraryHref({ ...filters, level: "" }) },
    subject && { label: subject, href: libraryHref({ ...filters, subject: "" }) },
  ].filter((item) => !!item);

  return (
    <main className="school-library-page">
      <header className="library-topbar">
        <Link href="/" className="library-back">← Home</Link>
        <nav aria-label="Learning"><Link href="/exams">Exam prep</Link><Link href="/bookshelf">My bookshelf{books.length > 0 && ` (${books.length})`}</Link></nav>
      </header>
      <section className="library-hero library-hero-compact">
        <h1>Find your next <em>book.</em></h1>
        <form className="library-search" onSubmit={submit} role="search" key={query}>
          <label className="sr-only" htmlFor="library-query">Search books and resources</label>
          <input id="library-query" name="q" type="search" maxLength={160} defaultValue={query} placeholder="Title, author or topic…" />
          <button type="submit">Search</button>
        </form>
        <nav className="library-kinds" aria-label="Type of resource">
          <Link href={libraryHref({ ...filters, kind: "" })} aria-current={kind ? undefined : "true"}>Everything</Link>
          {RESOURCE_KINDS.map((item) => <Link key={item.slug} href={libraryHref({ ...filters, kind: item.slug })} aria-current={kind === item.slug ? "true" : undefined}><span aria-hidden="true">{item.icon}</span> {item.name}</Link>)}
        </nav>
        <div className="library-filters">
          <label>Grade or form<select value={level} onChange={(event) => router.push(libraryHref({ ...filters, level: event.target.value }))}><option value="">{ALL_LEVELS}</option>{LEVELS.map((item) => <option key={item.name}>{item.name}</option>)}</select></label>
          <label>Subject<select value={subject} onChange={(event) => router.push(libraryHref({ ...filters, subject: event.target.value }))}><option value="">{ALL_SUBJECTS}</option>{SUBJECTS.map((item) => <option key={item.name}>{item.name}</option>)}</select></label>
        </div>
      </section>

      <section className="library-results" aria-busy={loading}>
        <div className="library-results-heading">
          <div>
            <h2>{kindName ?? "Books and resources"}</h2>
            <p role="status">{loading ? "Searching…" : outcome.error ? "Search unavailable" : `${outcome.total.toLocaleString("en")} ${outcome.total === 1 ? "result" : "results"}`}</p>
          </div>
          {active.length > 0 && <div className="library-active">{active.map((item) => <Link key={item.label} href={item.href} aria-label={`Remove filter ${item.label}`}>{item.label} ✕</Link>)}</div>}
        </div>
        {loading && <div className="school-book-grid" aria-hidden="true">{[1, 2, 3].map((n) => <div className="school-book-card book-loading" key={n} />)}</div>}
        {!loading && outcome.error && (
          <div className="library-message library-error">
            <b>We can’t search right now</b><p>{outcome.error}</p>
            <button type="button" onClick={() => setAttempt((n) => n + 1)}>Try again</button><Link href="/bookshelf">Open my bookshelf</Link>
          </div>
        )}
        {!loading && !outcome.error && outcome.results.length === 0 && (
          <div className="library-message">
            <b>Nothing found yet</b>
            <p>{active.length > 1 ? "Remove one of your filters above, or try a simpler word." : "Try a different word, or browse everything."}</p>
            <Link href="/library">Browse everything</Link>
          </div>
        )}
        {!loading && outcome.results.length > 0 && <div className="school-book-grid">{outcome.results.map((book) => <BookCard book={book} key={book.id} />)}</div>}
        {!loading && !outcome.error && outcome.totalPages > 1 && (
          <nav className="library-pagination" aria-label="Pages">
            {page > 0 && <Link href={libraryHref(filters, page - 1)}>← Previous</Link>}
            <span>Page {page + 1} of {outcome.totalPages}</span>
            {page + 1 < outcome.totalPages && <Link href={libraryHref(filters, page + 1)}>Next →</Link>}
          </nav>
        )}
      </section>

      <section className="library-stewardship">
        <div><h2>Teachers and librarians</h2><p>Add books once in the central DARE repository. Include the grade or form, subject and type (for example “past paper”) so learners can find them here.</p></div>
        <a href="https://library.dare.co.zw/workspace" target="_blank" rel="noopener noreferrer">Add a book ↗</a>
      </section>
      <footer className="school-library-footer"><span>Books kept by the DARE Digital Library</span><a href="https://library.dare.co.zw/terms" target="_blank" rel="noopener noreferrer">Responsible use and copyright</a></footer>
    </main>
  );
}

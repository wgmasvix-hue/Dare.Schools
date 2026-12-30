"use client";

import { useSearchParams } from "next/navigation";
import type { FormEvent, MouseEvent } from "react";
import BookCard from "../components/book-card";
import { BOOKS } from "@/lib/books";
import { findBooks, libraryHref, openShelves } from "@/lib/catalogue";

const shelves = openShelves(BOOKS);

// Changes the address without asking the server, so filters are instant and work offline.
const show = (href: string) => window.history.pushState(null, "", href);
function follow(event: MouseEvent<HTMLAnchorElement>) {
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  show(event.currentTarget.href);
}

export default function LibrarySearch() {
  const params = useSearchParams();

  // The address bar is the single source of truth, so Back, refresh and shared links all work.
  const query = (params.get("q") ?? "").slice(0, 160);
  const current = shelves.find((item) => item.slug === params.get("type"));
  const filters = { query, shelf: current?.slug ?? "", primary: params.get("primary") === "1" };
  const books = findBooks(BOOKS, filters);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    show(libraryHref({ ...filters, query: String(new FormData(event.currentTarget).get("q") ?? "") }));
  }

  return (
    <main className="school-library-page">
      <section className="library-hero">
        <h1>Library</h1>
        <form className="search-box" onSubmit={submit} role="search" key={query}>
          <label className="sr-only" htmlFor="library-query">Search books</label>
          <input id="library-query" name="q" type="search" maxLength={160} defaultValue={query} placeholder="Title, author or topic…" />
          <button type="submit">Search</button>
        </form>
        <nav className="library-kinds" aria-label="Shelves">
          <a href={libraryHref({ ...filters, shelf: "" })} onClick={follow} aria-current={current ? undefined : "true"}>Everything</a>
          {shelves.map((item) => <a key={item.slug} href={libraryHref({ ...filters, shelf: item.slug })} onClick={follow} aria-current={current === item ? "true" : undefined}><span aria-hidden="true">{item.icon}</span> {item.name}</a>)}
        </nav>
        <label className="library-primary"><input type="checkbox" checked={filters.primary} onChange={(event) => show(libraryHref({ ...filters, primary: event.target.checked }))} />Only books for primary school</label>
      </section>

      <section className="library-results">
        <div className="library-results-heading">
          <div>
            <h2>{current?.name ?? "Everything"}</h2>
            <p role="status">{books.length} {books.length === 1 ? "result" : "results"}{query && ` for “${query}”`}</p>
          </div>
          {current?.intro && <p className="shelf-intro">{current.intro}</p>}
          {query && <div className="library-active"><a href={libraryHref({ ...filters, query: "" })} onClick={follow}>Clear search ✕</a></div>}
        </div>
        {books.length > 0
          ? <div className="school-book-grid">{books.map((book) => <BookCard book={book} key={book.id} />)}</div>
          : (
            <div className="library-message">
              <b>Nothing found</b>
              <p>This is a small library. Try one simple word, or look at every shelf.</p>
              <a href={libraryHref({})} onClick={follow}>See everything</a>
            </div>
          )}
      </section>

      <section className="library-stewardship">
        <div>
          <h2>About these books</h2>
          <p>The storybooks and classics are free to read at Project Gutenberg or hear at LibriVox, and open on those websites. Most are old, and some show unfair attitudes of their time. The form on each book is our suggestion, so parents and teachers should check first. School textbooks and ZIMSEC past papers are not here yet.</p>
        </div>
      </section>
    </main>
  );
}

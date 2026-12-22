"use client";

import Link from "next/link";
import { FormEvent, useEffect, useState } from "react";

type Resource = {
  id: string;
  uuid: string;
  title: string;
  authors: string;
  date: string;
  subjects: string;
  description: string;
  handle: string;
  recordUrl: string;
  source: string;
};
type SearchResponse = {
  results: Resource[];
  total: number;
  page: number;
  totalPages: number;
  error?: string;
};

const levels = ["All levels", "Grade 1", "Grade 2", "Grade 3", "Grade 4", "Grade 5", "Grade 6", "Grade 7", "Form 1", "Form 2", "Form 3", "Form 4", "Form 5", "Form 6"];
const subjects = ["All subjects", "Mathematics", "Science", "English", "Shona", "Ndebele", "Agriculture", "History", "Geography", "ICT", "Heritage Studies"];

export default function SchoolLibraryPage() {
  const [query, setQuery] = useState("");
  const [level, setLevel] = useState("All levels");
  const [subject, setSubject] = useState("All subjects");
  const [results, setResults] = useState<Resource[]>([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  async function searchResources(nextPage = 0, values = { query, level, subject }) {
    setLoading(true);
    setError("");
    const params = new URLSearchParams({ q: values.query, page: String(nextPage), size: "12" });
    if (values.level !== "All levels") params.set("level", values.level);
    if (values.subject !== "All subjects") params.set("subject", values.subject);
    try {
      const response = await fetch(`/api/library?${params.toString()}`);
      const data: SearchResponse = await response.json();
      if (!response.ok) throw new Error(data.error || "The library could not be reached.");
      setResults(data.results ?? []);
      setTotal(data.total ?? 0);
      setPage(data.page ?? 0);
      setTotalPages(Math.max(1, data.totalPages ?? 1));
    } catch (cause) {
      setResults([]);
      setTotal(0);
      setError(cause instanceof Error ? cause.message : "The library could not be reached.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const initialQuery = params.get("q") ?? "";
    const requestedLevel = params.get("level") ?? "All levels";
    const requestedSubject = params.get("subject") ?? "All subjects";
    const initialLevel = levels.includes(requestedLevel) ? requestedLevel : "All levels";
    const initialSubject = subjects.includes(requestedSubject) ? requestedSubject : "All subjects";
    setQuery(initialQuery);
    setLevel(initialLevel);
    setSubject(initialSubject);
    void searchResources(0, { query: initialQuery, level: initialLevel, subject: initialSubject });
    // Read deep-link filters once when the page opens.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    void searchResources(0);
  }

  return (
    <main className="school-library-page">
      <header className="library-topbar">
        <Link href="/" className="library-back">← DARE Schools home</Link>
        <a href="https://library.dare.co.zw" target="_blank" rel="noopener noreferrer">Visit DARE Digital Library ↗</a>
      </header>
      <section className="library-hero">
        <span className="library-eyebrow">THE DARE SCHOOLS BOOKSHELF</span>
        <h1>Every book opens <em>a new world.</em></h1>
        <p>Find textbooks, storybooks, study guides and learning resources from the central DARE Digital Library.</p>
        <form className="library-search" onSubmit={submit}>
          <label className="sr-only" htmlFor="library-query">Search books and resources</label>
          <input id="library-query" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search by book title, author or topic…" />
          <button type="submit">Search books →</button>
        </form>
        <div className="library-filters">
          <label>School level<select value={level} onChange={(event) => setLevel(event.target.value)}>{levels.map((item) => <option key={item}>{item}</option>)}</select></label>
          <label>Subject<select value={subject} onChange={(event) => setSubject(event.target.value)}>{subjects.map((item) => <option key={item}>{item}</option>)}</select></label>
          <button type="button" onClick={() => void searchResources(0)}>Apply filters</button>
        </div>
      </section>

      <section className="library-results" aria-live="polite">
        <div className="library-results-heading">
          <div><span className="library-eyebrow">LIVE FROM DARE</span><h2>Explore the bookshelf</h2><p>{loading ? "Checking the central library…" : `${total.toLocaleString()} matching resources in the DARE repository`}</p></div>
          <span className="library-source-pill">● Central DARE repository</span>
        </div>
        {error && <div className="library-message library-error"><b>Library connection issue</b><p>{error}</p><button onClick={() => void searchResources(page)}>Try again</button></div>}
        {!error && loading && <div className="library-message">📚 Finding books for you…</div>}
        {!error && !loading && results.length === 0 && <div className="library-message"><span>🔎</span><b>No matching books found yet.</b><p>Try a different title, topic, grade or subject. You can also explore the full DARE catalogue.</p><a href="https://library.dare.co.zw" target="_blank" rel="noopener noreferrer">Browse the full DARE library ↗</a></div>}
        {!error && !loading && results.length > 0 && <div className="school-book-grid">{results.map((book) => <article className="school-book-card" key={book.id}><div className="school-book-cover" aria-hidden="true">📘</div><div className="school-book-content"><span className="book-source">{book.source}</span><h3>{book.title}</h3>{book.authors && <p className="book-author">{book.authors}</p>}{book.description && <p className="book-description">{book.description}</p>}<div className="book-meta">{book.date && <span>{book.date}</span>}{book.subjects && <span>{book.subjects}</span>}</div><a href={book.recordUrl} target="_blank" rel="noopener noreferrer">Open book record ↗</a></div></article>)}</div>}
        {!error && !loading && totalPages > 1 && <div className="library-pagination"><button disabled={page <= 0} onClick={() => void searchResources(page - 1)}>← Previous</button><span>Page {page + 1} of {totalPages}</span><button disabled={page + 1 >= totalPages} onClick={() => void searchResources(page + 1)}>Next →</button></div>}
      </section>

      <section className="library-stewardship">
        <div><span className="library-eyebrow">FOR TEACHERS & LIBRARIANS</span><h2>Have a book to add?</h2><p>Books are uploaded once to the central DARE repository. Approved staff can submit new books there, add catalogue details and set the correct access and copyright permissions. DARE Schools then discovers those records automatically.</p></div>
        <a href="https://library.dare.co.zw/workspace" target="_blank" rel="noopener noreferrer">Open DARE librarian workspace ↗</a>
      </section>
      <footer className="school-library-footer"><span>DARE Schools · Books preserved by DARE Digital Library</span><a href="https://library.dare.co.zw/terms" target="_blank" rel="noopener noreferrer">Responsible use & copyright</a></footer>
    </main>
  );
}

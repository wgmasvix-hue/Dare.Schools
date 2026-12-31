"use client";

import { listeningTime, SHELVES, type Book } from "@/lib/catalogue";
import { useSavedBooks } from "@/lib/device-store";

export default function BookCard({ book }: { book: Book }) {
  const { isSaved, toggle } = useSavedBooks();
  const saved = isSaved(book.id);
  const open = book.shelf === "cambridge" || book.shelf === "activities" ? "Open" : "Read";
  return (
    <article className="school-book-card">
      <div className="school-book-cover" aria-hidden="true">{SHELVES.find((shelf) => shelf.slug === book.shelf)?.icon ?? "📘"}</div>
      <div className="school-book-content">
        <h3 lang={book.lang}>{book.title}</h3>
        <p className="book-author">{book.authors}{book.year ? `, ${book.year}` : ""}</p>
        <p className="book-description">{book.about}</p>
        {book.note && <p className="book-note"><b>Good to know:</b> {book.note}</p>}
        <div className="book-meta">
          <span>{book.from ? `Best from ${book.from}` : "Primary and up"}</span>
          {book.listenMinutes && <span>🎧 {listeningTime(book.listenMinutes)}</span>}
        </div>
        <div className="book-actions">
          {book.read && <a href={book.read} target="_blank" rel="noopener noreferrer" aria-label={`${open} ${book.title}`}>{open} ↗</a>}
          {book.listen && <a href={book.listen} target="_blank" rel="noopener noreferrer" aria-label={`Listen to ${book.title}`}>Listen ↗</a>}
          <button type="button" aria-label={`${saved ? "Remove from" : "Save to"} my bookshelf: ${book.title}`} data-saved={saved} onClick={() => toggle(book.id)}>
            {saved ? "★ Saved" : "☆ Save"}
          </button>
        </div>
      </div>
    </article>
  );
}

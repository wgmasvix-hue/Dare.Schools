"use client";

import type { Resource } from "@/lib/catalogue";
import { useSavedBooks } from "@/lib/device-store";

export default function BookCard({ book }: { book: Resource }) {
  const { isSaved, toggle } = useSavedBooks();
  const saved = isSaved(book.id);
  return (
    <article className="school-book-card">
      <div className="school-book-cover" aria-hidden="true">📘</div>
      <div className="school-book-content">
        <h3>{book.title}</h3>
        {book.authors && <p className="book-author">{book.authors}</p>}
        {book.description && <p className="book-description">{book.description}</p>}
        <div className="book-meta">
          {book.date && <span>{book.date}</span>}
          {book.subjects && <span>{book.subjects}</span>}
        </div>
        <div className="book-actions">
          <a href={book.recordUrl} target="_blank" rel="noopener noreferrer">Open book ↗</a>
          <button type="button" aria-label={`${saved ? "Remove from" : "Save to"} my bookshelf: ${book.title}`} data-saved={saved} onClick={() => toggle(book)}>
            {saved ? "★ Saved" : "☆ Save"}
          </button>
        </div>
      </div>
    </article>
  );
}

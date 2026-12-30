"use client";

import Link from "next/link";
import BookCard from "../components/book-card";
import { useSavedBooks } from "@/lib/device-store";

export default function Bookshelf() {
  const { books } = useSavedBooks();
  return (
    <main className="school-library-page">
      <header className="library-topbar"><Link href="/library" className="library-back">← Library</Link><nav aria-label="Learning"><Link href="/exams">Exam prep</Link></nav></header>
      <section className="library-results">
        <div className="library-results-heading"><div><h1>My bookshelf</h1><p>Saved on this device only. You need internet to open a book, but this list works offline.</p></div></div>
        {books.length > 0
          ? <div className="school-book-grid">{books.map((book) => <BookCard book={book} key={book.id} />)}</div>
          : <div className="library-message"><b>Your shelf is empty</b><p>Tap “Save” on a book in the library to keep it here.</p><Link href="/library">Find a book</Link></div>}
      </section>
    </main>
  );
}

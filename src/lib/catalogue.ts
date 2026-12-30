// The school book list and its search. Kept free of framework code so it can be tested directly.
// Books live in src/data/books.json. The README explains how to add one.

export type Book = {
  id: string;
  title: string;
  authors: string;
  year?: number;
  shelf: string;
  about: string;
  /** Best from this form. Leave out for books that suit primary learners too. */
  from?: "Form 1" | "Form 3" | "Form 5";
  /** What a parent or teacher should know first. */
  note?: string;
  read?: string;
  listen?: string;
  listenMinutes?: number;
};

export type Shelf = { slug: string; name: string; icon: string; intro?: string };

/** A shelf appears on the site only when at least one book is on it. */
export const SHELVES: Shelf[] = [
  { slug: "past-papers", name: "Past papers", icon: "✏️" },
  { slug: "textbooks", name: "Textbooks", icon: "📘" },
  { slug: "notes", name: "Teachers’ notes", icon: "📝" },
  { slug: "african-stories", name: "African stories", icon: "🦁" },
  { slug: "stories", name: "Novels and adventures", icon: "📖" },
  { slug: "plays-poems", name: "Plays and poems", icon: "🎭" },
  { slug: "real-lives", name: "Real lives", icon: "🌍" },
  { slug: "learn", name: "Science, maths and writing", icon: "🧪" },
  {
    slug: "cambridge", name: "Cambridge past papers", icon: "🎓",
    intro: "For learners taking Cambridge exams, which are different from ZIMSEC. Papers open on Cambridge’s own website. Check your syllabus code with your teacher.",
  },
];
export const AUDIOBOOKS: Shelf = { slug: "audiobooks", name: "Audiobooks", icon: "🎧" };

/** The shelves that have something on them, with audiobooks last. */
export function openShelves(books: Book[]): Shelf[] {
  const open = SHELVES.filter((shelf) => books.some((book) => book.shelf === shelf.slug));
  return books.some((book) => book.listen) ? [...open, AUDIOBOOKS] : open;
}

export type Filters = { query?: string; shelf?: string; primary?: boolean };

export function libraryHref({ query, shelf, primary }: Filters): string {
  const params = new URLSearchParams();
  if (query?.trim()) params.set("q", query.trim());
  if (shelf) params.set("type", shelf);
  if (primary) params.set("primary", "1");
  const search = params.toString();
  return search ? `/library?${search}` : "/library";
}

/** Lower case, without accents or punctuation, so "bronte" finds "Brontë". */
export function searchWords(text: string): string[] {
  return text.normalize("NFD").replace(/\p{M}/gu, "").replace(/['’]/g, "").toLowerCase().match(/[\p{L}\p{N}]+/gu) ?? [];
}

/** Every word must appear at the start of a word in the book's details. Title matches come first. */
export function findBooks(books: Book[], { query = "", shelf = "", primary = false }: Filters): Book[] {
  const wanted = searchWords(query);
  const found = (words: string[], text: string[]) => words.every((word) => text.some((other) => other.startsWith(word)));
  const matches = books.filter((book) => {
    if (primary && book.from) return false;
    if (shelf === AUDIOBOOKS.slug ? !book.listen : shelf && book.shelf !== shelf) return false;
    const shelfName = SHELVES.find((item) => item.slug === book.shelf)?.name ?? "";
    return found(wanted, searchWords(`${book.title} ${book.authors} ${book.about} ${shelfName}`));
  });
  if (!wanted.length) return matches;
  const inTitle = (book: Book) => found(wanted, searchWords(book.title));
  return [...matches.filter(inTitle), ...matches.filter((book) => !inTitle(book))];
}

export function listeningTime(minutes: number): string {
  const hours = Math.floor(minutes / 60);
  return hours ? `${hours} h ${minutes % 60} min` : `${minutes} min`;
}

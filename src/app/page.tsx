import Link from "next/link";
import { BOOKS } from "@/lib/books";
import { libraryHref, openShelves } from "@/lib/catalogue";

const SHORTCUTS = [
  { label: "For primary school", hint: "Stories for younger readers", icon: "🦋", href: libraryHref({ primary: true }) },
  { label: "Audiobooks", hint: "Listen to a whole book", icon: "🎧", href: libraryHref({ shelf: "audiobooks" }) },
  { label: "African stories", hint: "Anansi and other tales", icon: "🦁", href: libraryHref({ shelf: "african-stories" }) },
  { label: "O-Level prep", hint: "Topic by topic", icon: "🎯", href: "/exams" },
];

export default function Home() {
  return (
    <main className="home">
      <section className="home-hero">
        <div>
          <h1>Hello, <em>curious minds!</em></h1>
          <p>Free books, audiobooks and O-Level revision for learners in Zimbabwe.</p>
          <form className="search-box" action="/library" role="search">
            <label className="sr-only" htmlFor="home-query">Search books</label>
            <input id="home-query" name="q" type="search" maxLength={160} placeholder="Find a book or author" />
            <button type="submit">Search</button>
          </form>
        </div>
        <div className="home-hero-picture" aria-hidden="true" />
      </section>

      <nav className="home-shortcuts" aria-label="Popular">
        {SHORTCUTS.map((item) => (
          <Link key={item.label} href={item.href}><span aria-hidden="true">{item.icon}</span><b>{item.label}</b><small>{item.hint}</small></Link>
        ))}
      </nav>

      <section className="home-section">
        <h2>Pick a shelf</h2>
        <div className="subject-grid">
          {openShelves(BOOKS).map((shelf) => <Link key={shelf.slug} href={libraryHref({ shelf: shelf.slug })}><span aria-hidden="true">{shelf.icon}</span>{shelf.name}</Link>)}
        </div>
      </section>

      <section className="home-section home-help">
        <article>
          <span aria-hidden="true">🦉</span>
          <div>
            <h2>Stuck? Ask Bernice</h2>
            <p>Bernice is an AI tutor who explains ideas in simple steps, from Grade 1 to Form 6. She can make mistakes, so check with your teacher too.</p>
            <a className="button" href="https://bernice.dare.co.zw" target="_blank" rel="noopener noreferrer">Ask Bernice ↗</a>
          </div>
        </article>
        <article>
          <span aria-hidden="true">🧭</span>
          <div>
            <h2>Official curriculum</h2>
            <p>See exactly what your school level covers under Zimbabwe’s Heritage-Based Curriculum.</p>
            <div className="button-row">
              <a className="button button-quiet" href="https://www5.zimsec.co.zw/syllabi/" target="_blank" rel="noopener noreferrer">ZIMSEC syllabuses ↗</a>
              <a className="button button-quiet" href="https://mopsezw.learningpassport.org/" target="_blank" rel="noopener noreferrer">Learning Passport ↗</a>
            </div>
          </div>
        </article>
      </section>
    </main>
  );
}

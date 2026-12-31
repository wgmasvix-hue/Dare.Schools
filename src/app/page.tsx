import Link from "next/link";
import { BOOKS } from "@/lib/books";
import { libraryHref, openShelves } from "@/lib/catalogue";

const SHORTCUTS = [
  { label: "For primary school", hint: "Stories for younger readers", icon: "🦋", href: libraryHref({ primary: true }) },
  { label: "Audiobooks", hint: "Listen to a whole book", icon: "🎧", href: libraryHref({ shelf: "audiobooks" }) },
  { label: "ChiShona and isiNdebele", hint: "Stories in our languages", icon: "💬", href: libraryHref({ shelf: "shona-ndebele" }) },
  { label: "O-Level prep", hint: "Topic by topic", icon: "🎯", href: "/exams" },
];

export default function Home() {
  return (
    <main className="home">
      <section className="home-hero">
        <div>
          <h1>Hello, <em>curious minds!</em></h1>
          <p>Free stories, textbooks, science activities and O-Level revision for learners in Zimbabwe.</p>
          <form className="search-box" action="/library" role="search">
            <label className="sr-only" htmlFor="home-query">Search books</label>
            <input id="home-query" name="q" type="search" maxLength={160} placeholder="Find a book or author" />
            <button type="submit">Search</button>
          </form>
        </div>
        <div className="home-hero-picture" aria-hidden="true"><span>🦁</span><span>📖</span><span>🌍</span></div>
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
          <span aria-hidden="true">🛟</span>
          <div>
            <h2>Worried or unsafe?</h2>
            <p>Tell an adult you trust, or call Childline Zimbabwe on 116. It is free, day and night.</p>
            <div className="button-row">
              <a className="button" href="tel:116">Call 116</a>
              <Link className="button button-quiet" href="/safety">How to stay safe</Link>
            </div>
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

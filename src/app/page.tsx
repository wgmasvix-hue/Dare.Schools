import Link from "next/link";
import { LEVELS, libraryHref } from "@/lib/catalogue";

const SUBJECTS = [
  { name: "Mathematics", icon: "🔢" }, { name: "Science", icon: "🧪" }, { name: "English", icon: "📚" },
  { name: "Shona", icon: "🗣️" }, { name: "Ndebele", icon: "💬" }, { name: "Heritage & History", icon: "🌍" },
  { name: "Agriculture", icon: "🌱" }, { name: "ICT", icon: "💻" }, { name: "Creative Arts", icon: "🎨" },
];

const SHORTCUTS = [
  { label: "Past papers", hint: "Practise for exams", icon: "✏️", href: libraryHref({ kind: "past-papers" }) },
  { label: "Textbooks", hint: "For every level", icon: "📘", href: libraryHref({ kind: "textbooks" }) },
  { label: "Story books", hint: "Read for fun", icon: "📖", href: libraryHref({ kind: "story-books" }) },
  { label: "O-Level prep", hint: "Topic by topic", icon: "🎯", href: "/exams" },
];

const primary = LEVELS.filter((level) => level.name.startsWith("Grade"));
const secondary = LEVELS.filter((level) => level.name.startsWith("Form"));

export default function Home() {
  return (
    <main className="home">
      <section className="home-hero">
        <div>
          <h1>Hello, <em>curious minds!</em></h1>
          <p>Books, past papers and revision help for every learner in Zimbabwe.</p>
          <form className="search-box" action="/library" role="search">
            <label className="sr-only" htmlFor="home-query">Search books and topics</label>
            <input id="home-query" name="q" type="search" maxLength={160} placeholder="What are you learning?" />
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
        <h2>Find books for your level</h2>
        <div className="level-groups">
          {[{ name: "Primary", icon: "🦋", levels: primary }, { name: "High school", icon: "🚀", levels: secondary }].map((group) => (
            <div className="level-group" key={group.name}>
              <h3><span aria-hidden="true">{group.icon}</span> {group.name}</h3>
              <div className="chips">{group.levels.map((level) => <Link key={level.name} href={libraryHref({ level: level.name })}>{level.name}</Link>)}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="home-section">
        <h2>Pick a subject</h2>
        <div className="subject-grid">
          {SUBJECTS.map((subject) => <Link key={subject.name} href={libraryHref({ subject: subject.name })}><span aria-hidden="true">{subject.icon}</span>{subject.name}</Link>)}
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

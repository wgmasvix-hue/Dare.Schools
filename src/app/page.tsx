"use client";

import Image from "next/image";
import { useMemo, useState } from "react";

type Resource = { title: string; type: string; subject: string; level: string; detail: string; icon: string; tone: string; tag: string };
const resources: Resource[] = [
  { title: "Mathematics made clear", type: "Study notes", subject: "Mathematics", level: "Grade 7", detail: "Number, fractions, geometry and problem-solving.", icon: "∑", tone: "mint", tag: "Primary" },
  { title: "The living world", type: "Learning guide", subject: "Science", level: "Grade 6", detail: "Explore plants, animals, habitats and health.", icon: "♧", tone: "peach", tag: "Primary" },
  { title: "English language skills", type: "Workbook", subject: "English", level: "Form 1", detail: "Reading, grammar, comprehension and writing.", icon: "Aa", tone: "lavender", tag: "Secondary" },
  { title: "Principles of Accounting", type: "Revision notes", subject: "Commerce", level: "Form 4", detail: "Understand source documents and double entry.", icon: "▤", tone: "blue", tag: "Secondary" },
  { title: "Geography of Zimbabwe", type: "Study guide", subject: "Geography", level: "Form 2", detail: "Landforms, climate, people and the environment.", icon: "⌖", tone: "sand", tag: "Secondary" },
  { title: "Shona: Mutauro netsika", type: "Reading resource", subject: "Shona", level: "Grade 5", detail: "Build language confidence through stories and practice.", icon: "文", tone: "rose", tag: "Primary" },
];
const subjects = ["All subjects", "Mathematics", "Science", "English", "Commerce", "Geography", "Shona"];
const primaryLevels = ["Grade 1", "Grade 2", "Grade 3", "Grade 4", "Grade 5", "Grade 6", "Grade 7"];
const secondaryLevels = ["Form 1", "Form 2", "Form 3", "Form 4", "Form 5", "Form 6"];

export default function Home() {
  const [school, setSchool] = useState<"Primary" | "Secondary">("Primary");
  const [level, setLevel] = useState("Grade 7");
  const [subject, setSubject] = useState("All subjects");
  const [query, setQuery] = useState("");
  const [activeNav, setActiveNav] = useState("Discover");
  const [showAll, setShowAll] = useState(false);
  const levels = school === "Primary" ? primaryLevels : secondaryLevels;
  const visible = useMemo(() => resources.filter((r) => (showAll || r.tag === school) && (subject === "All subjects" || r.subject === subject) && (query.trim() === "" || (r.title + r.detail + r.subject + r.level).toLowerCase().includes(query.toLowerCase()))), [school, subject, query, showAll]);
  const chooseSchool = (next: "Primary" | "Secondary") => { setSchool(next); setLevel(next === "Primary" ? "Grade 7" : "Form 1"); setShowAll(false); };

  return (
    <main>
      <div className="announcement"><span className="announcement-dot" /> A new world of learning, built for Zimbabwe <span className="announcement-link">Explore DARE Schools <span aria-hidden>↗</span></span></div>
      <header className="site-header">
        <a className="brand" href="#" aria-label="DARE Schools home"><Image src="/dare-schools-logo.svg" alt="DARE Schools" width={190} height={48} priority className="brand-logo" /></a>
        <nav className="desktop-nav" aria-label="Main navigation">
          {["Discover", "Subjects", "Reading room", "For teachers"].map((n) => <button key={n} className={activeNav === n ? "nav-link active" : "nav-link"} onClick={() => { setActiveNav(n); if(n === "Subjects") document.getElementById("subjects")?.scrollIntoView({behavior:"smooth"}); }}>{n}</button>)}
        </nav>
        <div className="header-actions"><button className="sign-in" onClick={() => alert("Student and teacher accounts are coming soon.")}>Sign in</button><button className="join-button" onClick={() => alert("Learner and teacher registration is coming soon.")}>Get started <span>↗</span></button><button className="mobile-menu" aria-label="Menu" onClick={() => setActiveNav(activeNav === "Menu" ? "Discover" : "Menu")}>☰</button></div>
      </header>

      <section className="hero">
        <div className="hero-copy">
          <div className="eyebrow"><span className="eyebrow-star">✳</span> THE DIGITAL LIBRARY FOR EVERY LEARNER</div>
          <h1>Big dreams begin<br/>with <em>what you learn.</em></h1>
          <p className="hero-description">A world of books, ideas and discovery — created for Zimbabwe’s primary and secondary school learners.</p>
          <div className="hero-ctas"><a className="primary-cta" href="#library">Explore the library <span>→</span></a><a className="text-cta" href="#how-it-works">See how it works <span>↗</span></a></div>
          <div className="hero-proof"><div className="avatar-stack"><span>👩🏾‍🎓</span><span>👨🏿‍🎓</span><span>👩🏽‍🏫</span></div><span><b>For curious minds.</b><br/>From the first lesson to the final exam.</span></div>
        </div>
        <div className="hero-art">
          <div className="art-glow" />
          <div className="floating-note note-top"><span>✦</span> Keep discovering</div>
          <div className="book-scene"><div className="book-back" /><div className="book-left"><span className="book-sun">☼</span><b>THE<br/>WORLD<br/>OF IDEAS</b><small>READ · LEARN · GROW</small></div><div className="book-right"><div className="book-illustration"><span className="sun-disc"/><span className="hill hill-one"/><span className="hill hill-two"/><span className="tree">♣</span></div><div className="book-lines"><i/><i/><i/></div></div></div>
          <div className="floating-note note-bottom"><span>✳</span><div><b>Learning without limits</b><small>One discovery at a time</small></div></div>
          <div className="art-spark spark-one">✳</div><div className="art-spark spark-two">✦</div>
        </div>
        <div className="hero-bottom"><span>01 / A LIBRARY FOR ALL</span><span className="scroll-cue">SCROLL TO DISCOVER <i>↓</i></span><span>ROOTED IN ZIMBABWE <b>✳</b></span></div>
      </section>

      <section className="path-section" id="how-it-works">
        <div className="section-kicker">YOUR LEARNING JOURNEY</div><div className="path-heading"><h2>One library.<br/><em>Every stage.</em></h2><p>Whether you’re learning your first sums or preparing for your next big exam, there’s a place for you here.</p></div>
        <div className="path-cards">
          <button className={school === "Primary" ? "path-card primary-card selected" : "path-card primary-card"} onClick={() => {chooseSchool("Primary"); document.getElementById("library")?.scrollIntoView({behavior:"smooth"});}}><span className="path-number">01 / PRIMARY</span><span className="path-illustration primary-illustration"><i>✿</i><b>ABC</b><span>✦</span></span><span className="path-title">Little learners,<br/><em>limitless wonder.</em></span><span className="path-meta">GRADE 1 — 7 <b>↗</b></span></button>
          <button className={school === "Secondary" ? "path-card secondary-card selected" : "path-card secondary-card"} onClick={() => {chooseSchool("Secondary"); document.getElementById("library")?.scrollIntoView({behavior:"smooth"});}}><span className="path-number">02 / SECONDARY</span><span className="path-illustration secondary-illustration"><i>∑</i><b>✧</b><span>π</span></span><span className="path-title">Curious minds,<br/><em>bold futures.</em></span><span className="path-meta">FORM 1 — 6 <b>↗</b></span></button>
          <div className="teacher-card"><span className="teacher-icon">✎</span><span className="path-number">03 / EDUCATORS</span><h3>For those who<br/>make learning <em>matter.</em></h3><p>Teaching resources, lesson inspiration and a growing collection of classroom materials.</p><a href="#library">Explore teacher resources ↗</a></div>
        </div>
      </section>

      <section className="library-section" id="library">
        <div className="library-top"><div><div className="section-kicker">THE KNOWLEDGE COLLECTION</div><h2>Find your next <em>discovery.</em></h2></div><span className="library-count">A GROWING WORLD OF KNOWLEDGE <b>✳</b></span></div>
        <div className="library-controls"><div className="school-switch"><button className={school === "Primary" ? "switch-active" : ""} onClick={() => chooseSchool("Primary")}>Primary school</button><button className={school === "Secondary" ? "switch-active" : ""} onClick={() => chooseSchool("Secondary")}>High school</button></div><label className="search-box"><span>⌕</span><input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search books, subjects, topics..." aria-label="Search resources"/><kbd>⌘ K</kbd></label></div>
        <div className="filter-row"><div className="level-filters">{levels.map((l) => <button key={l} onClick={() => setLevel(l)} className={level === l ? "level-chip chosen" : "level-chip"}>{l}</button>)}</div><label className="subject-select"><span>SUBJECT</span><select value={subject} onChange={(e) => setSubject(e.target.value)}>{subjects.map((s) => <option key={s}>{s}</option>)}</select></label></div>
        <div className="resource-heading"><div><span className="section-kicker">PICKED FOR YOUR JOURNEY</span><h3>Explore learning resources</h3></div><button className="view-all" onClick={() => setShowAll(!showAll)}>{showAll ? "Show my school" : "View all resources"} <span>↗</span></button></div>
        <div className="resource-grid">{visible.length ? visible.map((r) => <article className="resource-card" key={r.title}><div className={"resource-cover "+r.tone}><span className="cover-type">{r.type}</span><span className="cover-icon">{r.icon}</span><span className="cover-subject">{r.subject}</span><span className="cover-level">{r.level}</span></div><div className="resource-info"><div className="resource-meta"><span>{r.type}</span><span>·</span><span>{r.level}</span></div><h4>{r.title}</h4><p>{r.detail}</p><button onClick={() => alert("This sample catalogue item is a design preview. Verified learning materials will be added before launch.")}>Explore resource <span>→</span></button></div></article>) : <div className="empty-state">No matching resources yet. Try another subject or search term.</div>}</div>
        <p className="catalogue-note">Catalogue preview · Sample titles illustrate the planned experience; verified and licensed learning materials will be added as the collection grows.</p>
      </section>

      <section className="values-section" id="subjects"><div className="values-intro"><div className="section-kicker">MORE THAN A LIBRARY</div><h2>Knowledge should<br/>have <em>no boundaries.</em></h2><p>Built around the way Zimbabwean learners study, explore and grow — with access designed for real classrooms and real life.</p></div><div className="value-list"><div><span>✳</span><section><b>Made for our curriculum</b><p>Learning journeys organised around Zimbabwean school levels and subjects.</p></section><small>01</small></div><div><span>◉</span><section><b>Learning that travels</b><p>A mobile-first experience, with offline access planned for low-connectivity settings.</p></section><small>02</small></div><div><span>⌘</span><section><b>Every learner belongs</b><p>A welcoming space for different ages, abilities, languages and learning needs.</p></section><small>03</small></div><div><span>✎</span><section><b>Teachers are partners</b><p>Practical resources that support educators and enrich classroom learning.</p></section><small>04</small></div></div></section>

      <section className="closing-cta"><div className="closing-star">✳</div><div className="section-kicker">THE FUTURE IS YOURS TO DISCOVER</div><h2>Turn the next page.<br/><em>Open a new world.</em></h2><p>Start with a question. Leave with a thousand possibilities.</p><a href="#library" className="primary-cta">Discover DARE Schools <span>→</span></a><span className="closing-orbit orbit-a"/><span className="closing-orbit orbit-b"/></section>
      <footer><a className="footer-brand" href="#" aria-label="DARE Schools home"><Image src="/dare-schools-logo-light.svg" alt="DARE Schools" width={190} height={48} className="footer-logo" /></a><span>AFRICAN KNOWLEDGE. OPEN FOR ALL.</span><span>© 2026 DARE Schools</span></footer>
    </main>
  );
}

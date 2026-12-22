"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";

const subjects = [
  { name: "Mathematics", icon: "🔢", tone: "sun", description: "Numbers, puzzles and patterns" },
  { name: "Science", icon: "🧪", tone: "mint", description: "Explore how things work" },
  { name: "English", icon: "📚", tone: "sky", description: "Read, write and tell stories" },
  { name: "Shona", icon: "🗣️", tone: "peach", description: "Mutauro wedu, nyaya dzedu" },
  { name: "Ndebele", icon: "💬", tone: "lilac", description: "Learn and share language" },
  { name: "Heritage & History", icon: "🌍", tone: "mint", description: "Discover Zimbabwe and Africa" },
  { name: "Agriculture", icon: "🌱", tone: "leaf", description: "Grow ideas and healthy crops" },
  { name: "ICT", icon: "💻", tone: "sky", description: "Create with technology" },
  { name: "Creative Arts", icon: "🎨", tone: "peach", description: "Make, imagine and express" },
];
const shortcuts = [
  { label: "Story books", icon: "📖", href: "/library", tone: "peach" },
  { label: "Textbooks", icon: "📚", href: "/library", tone: "sky" },
  { label: "Past papers", icon: "✏️", href: "/library", tone: "sun" },
  { label: "Fun activities", icon: "🧩", href: "#activities", tone: "lilac" },
  { label: "Meet Bernice", icon: "🤖", href: "#tutor", tone: "mint" },
];
export default function Home() {
  const [search, setSearch] = useState("");
  const [activeSubject, setActiveSubject] = useState("All");
  const filtered = useMemo(() => subjects.filter((s) => (activeSubject === "All" || s.name === activeSubject) && (s.name + " " + s.description).toLowerCase().includes(search.toLowerCase())), [activeSubject, search]);
  return (
    <main className="school-site" id="top">
      <div className="top-note"><span>☀️</span> A happy place to learn, discover and grow <span className="note-right">Made for Zimbabwe 🇿🇼</span></div>
      <header className="school-header">
        <a className="school-brand" href="#top" aria-label="DARE Schools home">
          <Image src="/dare-schools-logo-light.svg" alt="DARE Schools" width={205} height={52} priority />
          <span className="brand-description">Your learning adventure!</span>
        </a>
        <nav className="school-nav" aria-label="Main navigation">
          <Link className="nav-current" href="/">🏠 <span>Home</span></Link>
          <a href="#primary">🌈 <span>Primary</span></a>
          <a href="#secondary">🎓 <span>High School</span></a>
          <Link href="/library">📚 <span>Library</span></Link><a href="#syllabus">🧭 <span>Syllabus</span></a>
          <a href="https://bernice.dare.co.zw" target="_blank" rel="noopener noreferrer">🌟 <span>Bernice for Learners</span></a>
        </nav>
        <div className="header-tools"><Link className="header-search" href="/library" aria-label="Find learning resources">🔎</Link><a className="header-signin" href="#journey">Choose your class <span>→</span></a></div>
      </header>

      <section className="school-hero">
        <div className="hero-art" aria-hidden="true"><span className="hero-sun">☀️</span><span className="hero-book">📚</span><span className="hero-pencil">✏️</span><span className="hero-star">⭐</span></div>
        <div className="hero-content">
          <span className="hero-kicker"><span>✨</span> BIG IDEAS START HERE</span>
          <h1>Hello, <em>curious minds!</em></h1>
          <p className="hero-intro">A bright world of books, stories and discoveries — made for every learner in Zimbabwe.</p>
          <div className="hero-actions"><Link className="hero-primary" href="/library">Explore the library <span>→</span></Link><a className="hero-secondary" href="https://bernice.dare.co.zw" target="_blank" rel="noopener noreferrer">Meet Bernice, your friendly learning buddy 🌟</a></div>
          <div className="hero-friends"><span>👧🏽</span><span>👦🏾</span><span>🧒🏿</span><p><b>Every learner belongs here!</b><small>Learn at your own pace. Keep being curious.</small></p></div>
        </div>
        <div className="hero-picture" role="img" aria-label="Happy school learners reading and learning together" />
        <div className="hero-caption">🌟 Little steps. Brilliant discoveries.</div>
      </section>

      <section className="shortcut-strip" aria-label="Quick learning links">
        {shortcuts.map((item) => <a key={item.label} href={item.href} className={"shortcut "+item.tone}><span>{item.icon}</span><b>{item.label}</b><i>→</i></a>)}
      </section>

      <section className="journey-section" id="journey">
        <div className="section-heading"><span className="eyebrow">PICK YOUR PATH</span><h2>Where are you on your <em>learning journey?</em></h2><p>Choose your exact grade or form. Bernice will open with your school level already selected!</p></div>
        <div className="school-paths">
          <article className="school-path primary-path" id="primary">
            <div className="path-emoji">🦋</div><div className="path-copy"><span className="path-kicker">FOR OUR LITTLE EXPLORERS</span><h3>DARE Primary</h3><p>Stories, colourful lessons, activities and fun ways to practise.</p><div className="grade-pills"><a href="https://bernice.dare.co.zw/?level=Grade%201" target="_blank" rel="noopener noreferrer" aria-label="Start learning as Grade 1">Grade 1</a><a href="https://bernice.dare.co.zw/?level=Grade%202" target="_blank" rel="noopener noreferrer" aria-label="Start learning as Grade 2">Grade 2</a><a href="https://bernice.dare.co.zw/?level=Grade%203" target="_blank" rel="noopener noreferrer" aria-label="Start learning as Grade 3">Grade 3</a><a href="https://bernice.dare.co.zw/?level=Grade%204" target="_blank" rel="noopener noreferrer" aria-label="Start learning as Grade 4">Grade 4</a><a href="https://bernice.dare.co.zw/?level=Grade%205" target="_blank" rel="noopener noreferrer" aria-label="Start learning as Grade 5">Grade 5</a><a href="https://bernice.dare.co.zw/?level=Grade%206" target="_blank" rel="noopener noreferrer" aria-label="Start learning as Grade 6">Grade 6</a><a href="https://bernice.dare.co.zw/?level=Grade%207" target="_blank" rel="noopener noreferrer" aria-label="Start learning as Grade 7">Grade 7</a></div><a href="#library">Let&apos;s explore <b>→</b></a></div>
          </article>
          <article className="school-path secondary-path" id="secondary">
            <div className="path-emoji">🚀</div><div className="path-copy"><span className="path-kicker">FOR OUR BIG THINKERS</span><h3>DARE High School</h3><p>Study guides, revision notes, exam practice and tools to reach your goals.</p><div className="grade-pills"><a href="https://bernice.dare.co.zw/?level=Form%201" target="_blank" rel="noopener noreferrer" aria-label="Start learning as Form 1">Form 1</a><a href="https://bernice.dare.co.zw/?level=Form%202" target="_blank" rel="noopener noreferrer" aria-label="Start learning as Form 2">Form 2</a><a href="https://bernice.dare.co.zw/?level=Form%203" target="_blank" rel="noopener noreferrer" aria-label="Start learning as Form 3">Form 3</a><a href="https://bernice.dare.co.zw/?level=Form%204" target="_blank" rel="noopener noreferrer" aria-label="Start learning as Form 4">Form 4</a><a href="https://bernice.dare.co.zw/?level=Form%205" target="_blank" rel="noopener noreferrer" aria-label="Start learning as Form 5">Form 5</a><a href="https://bernice.dare.co.zw/?level=Form%206" target="_blank" rel="noopener noreferrer" aria-label="Start learning as Form 6">Form 6</a></div><a href="#library">Start learning <b>→</b></a></div>
          </article>
        </div>
      </section>

      <section className="subject-section" id="library">
        <div className="section-heading subject-title"><span className="eyebrow">FIND SOMETHING FANTASTIC</span><h2>What would you like to <em>learn today?</em></h2><p>Pick a subject or search for a topic. Your next discovery is waiting!</p></div>
        <form className="hero-search" onSubmit={(e) => { e.preventDefault(); document.getElementById("subject-grid")?.scrollIntoView({ behavior: "smooth" }); }}>
          <span>🔎</span><input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search for a subject or topic..." aria-label="Search for a subject or topic"/><button type="submit">Find it!</button>
        </form>
        <div className="subject-filter"><button className={activeSubject === "All" ? "selected" : ""} onClick={() => setActiveSubject("All")}>🌟 All subjects</button>{subjects.map((s) => <button key={s.name} className={activeSubject === s.name ? "selected" : ""} onClick={() => setActiveSubject(s.name)}>{s.icon} {s.name}</button>)}</div>
        <div className="subject-grid" id="subject-grid">{filtered.map((s) => <button className={"subject-card "+s.tone} key={s.name} onClick={() => setActiveSubject(s.name)}><span className="subject-symbol">{s.icon}</span><b>{s.name}</b><small>{s.description}</small><i>Explore →</i></button>)}{filtered.length === 0 && <p className="no-subjects">We couldn&apos;t find that yet. Try another word! 💛</p>}</div>
      </section>

      <section className="syllabus-section" id="syllabus">
<div className="section-heading"><span className="eyebrow">LEARN WHAT YOUR SCHOOL TEACHES</span><h2>Zimbabwe’s <em>curriculum corner</em></h2><p>Explore Zimbabwe’s Heritage-Based Curriculum Framework 2024–2030 and the official syllabus collections. Choose your school level and open the relevant curriculum source.</p></div>
<div className="syllabus-grid">
<article className="syllabus-card"><span className="syllabus-icon">🧸</span><div><small>EARLY LEARNING</small><h3>Infant School</h3><p>Early learning syllabuses and learning materials for infant classes.</p><a href="https://www5.zimsec.co.zw/syllabi/" target="_blank" rel="noopener noreferrer">Explore ZIMSEC syllabuses ↗</a></div></article>
<article className="syllabus-card"><span className="syllabus-icon">🦋</span><div><small>GRADES 1–7</small><h3>Primary School</h3><p>Heritage-Based Curriculum learning resources and syllabus collections for primary learners.</p><a href="https://mopsezw.learningpassport.org/" target="_blank" rel="noopener noreferrer">Open Zimbabwe Learning Passport ↗</a></div></article>
<article className="syllabus-card"><span className="syllabus-icon">🚀</span><div><small>FORMS 1–4</small><h3>O-Level</h3><p>Use the Ministry’s Heritage-Based Curriculum resources alongside ZIMSEC’s official examination syllabuses.</p><a href="https://www5.zimsec.co.zw/syllabi/" target="_blank" rel="noopener noreferrer">Browse official ZIMSEC syllabuses ↗</a></div></article>
<article className="syllabus-card"><span className="syllabus-icon">🎓</span><div><small>FORMS 5–6</small><h3>A-Level</h3><p>Advanced-level learning resources and official ZIMSEC syllabus guidance for deeper study.</p><a href="https://www5.zimsec.co.zw/syllabi/" target="_blank" rel="noopener noreferrer">Browse official ZIMSEC syllabuses ↗</a></div></article>
</div>
<div className="syllabus-note"><span>💡</span><p><b>How to learn with Bernice:</b> Ask her to explain a topic from your class and subject. She should follow the relevant syllabus objectives, explain in age-appropriate steps and create practice questions. Check the official syllabus for exact examinable requirements.</p></div>
<div className="syllabus-sources"><b>CURRICULUM SOURCES</b><a href="https://www5.zimsec.co.zw/syllabi/" target="_blank" rel="noopener noreferrer">ZIMSEC — official syllabuses ↗</a><a href="https://mopsezw.learningpassport.org/" target="_blank" rel="noopener noreferrer">Zimbabwe Learning Passport ↗</a></div>
</section>
<section className="tutor-section" id="tutor"><div className="tutor-mascot">🦉</div><div><span className="eyebrow">A FRIENDLY HELPER FOR EVERY SCHOOL LEVEL</span><h2>Learn with <em>Bernice!</em></h2><p>Meet Bernice, your kind and patient AI learning buddy. Whether you are in Grade 1 or Form 6, she can explain tricky ideas in simple steps, help with homework and give you practice questions at your level.</p><div className="bernice-levels"><span>🧸 Grades 1–3</span><span>🦋 Grades 4–7</span><span>🚀 Forms 1–6</span></div><a href="https://bernice.dare.co.zw" target="_blank" rel="noopener noreferrer">Let’s learn with Bernice <b>→</b></a><small>Ask questions, learn at your own pace and remember: mistakes help your brain grow!</small></div><div className="tutor-stars">✨ 💡 ⭐</div></section>

      <section className="promise-section" id="activities"><div className="section-heading"><span className="eyebrow">LEARNING SHOULD FEEL GOOD</span><h2>Big dreams grow from <em>little discoveries.</em></h2><p>DARE Schools brings Zimbabwean learners and teachers together with resources that make learning easier to enjoy.</p></div><div className="promise-grid"><article><span>🇿🇼</span><b>Made for Zimbabwe</b><p>Learning journeys shaped around our school levels and subjects.</p></article><article><span>💛</span><b>A place for everyone</b><p>Welcoming, clear and easy to use on phones, tablets and computers.</p></article><article><span>🌱</span><b>Grow every day</b><p>Read, practise, ask questions and celebrate your progress.</p></article></div></section>

      <section className="final-banner"><span>🌟 THE NEXT GREAT DISCOVERY IS YOURS</span><h2>Turn a page.<br/><em>Find your wonder.</em></h2><p>One question can open a whole new world.</p><a href="#library">Discover DARE Schools <b>→</b></a></section>

      <footer className="school-footer"><div className="footer-identity"><Image src="/dare-schools-logo-light.svg" alt="DARE Schools" width={205} height={52}/><span>A happy place to learn, discover and grow.<br/><b>Made for Zimbabwe. Open to all.</b></span></div><div className="footer-links"><b>LET&apos;S EXPLORE</b><a href="#primary">Primary</a><a href="#secondary">High School</a><a href="#library">Learning Library</a><a href="https://bernice.dare.co.zw" target="_blank" rel="noopener noreferrer">Bernice AI Tutor</a></div><div className="footer-about"><b>OUR PROMISE</b><p>Every child deserves a welcoming place to read, learn, ask questions and imagine a bright future.</p></div><div className="footer-bottom"><span>© 2026 DARE Schools</span><span>LEARN • PLAY • DISCOVER • GROW</span><span><a href="/privacy">Privacy</a> · <a href="/safety">Child safety</a></span></div></footer>
    </main>
  );
}

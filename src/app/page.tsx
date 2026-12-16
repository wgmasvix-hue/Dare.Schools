"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";

const resources = [
  { name: "Mathematics", icon: "＋", color: "violet", description: "Numbers, patterns and problem solving" },
  { name: "Sciences", icon: "⚗", color: "green", description: "Discover how the world works" },
  { name: "English", icon: "▤", color: "orange", description: "Reading, writing and communication" },
  { name: "Languages", icon: "文", color: "purple", description: "Shona, Ndebele and more" },
  { name: "Humanities", icon: "♟", color: "gold", description: "People, history and society" },
  { name: "Agriculture", icon: "♧", color: "leaf", description: "Farming and the environment" },
  { name: "ICT", icon: "▣", color: "blue", description: "Digital skills and technology" },
  { name: "Arts", icon: "✿", color: "orange", description: "Creative expression" },
  { name: "Physical Education", icon: "↗", color: "purple", description: "Movement, health and sport" },
];
const quickLinks = [
  { label: "Textbooks", icon: "▤", href: "#library" },
  { label: "Past Papers", icon: "▧", href: "#past-papers" },
  { label: "Videos", icon: "▷", href: "#videos" },
  { label: "Experiments", icon: "⚗", href: "#experiments" },
  { label: "Notes", icon: "▱", href: "#notes" },
  { label: "AI Tutor", icon: "✳", href: "#ai-tutor" },
  { label: "Offline Access", icon: "↓", href: "#offline" },
];

export default function Home() {
  const [search, setSearch] = useState("");
  const [activeSubject, setActiveSubject] = useState("All Subjects");
  const filtered = useMemo(() => resources.filter((item) => (activeSubject === "All Subjects" || item.name === activeSubject) && (item.name + item.description).toLowerCase().includes(search.toLowerCase())), [activeSubject, search]);

  return (
    <main className="school-site" id="top">
      <header className="school-header">
        <a className="school-brand" href="#top" aria-label="DARE Schools home">
          <Image src="/dare-schools-logo-light.svg" alt="DARE Schools" width={218} height={55} priority />
          <span className="brand-divider" />
          <span className="brand-description">Digital Academic<br/>Repository &amp; Education<br/><b>Schools Edition</b></span>
        </a>
        <nav className="school-nav" aria-label="Main navigation">
          <Link className="nav-current" href="/">⌂ <span>Home</span></Link>
          <a href="#primary">♧ <span>Primary</span></a>
          <a href="#secondary">▰ <span>High School</span></a>
          <a href="#library">▤ <span>Library</span></a>
          <a href="#past-papers">▧ <span>Past Papers</span></a>
          <a href="#ai-tutor">✳ <span>AI Tutor</span></a>
          <a href="#teachers">♙ <span>For Teachers</span></a>
        </nav>
        <div className="header-tools"><a className="header-search" href="#library" aria-label="Search library">⌕</a><a className="header-signin" href="#signin">♙ &nbsp;Sign in</a></div>
      </header>

      <section className="school-hero">
        <div className="hero-image" role="img" aria-label="Zimbabwean school learners studying together in a library" />
        <div className="hero-shade" />
        <div className="hero-content">
          <div className="hero-brand-lockup">
            <Image src="/dare-schools-logo-light.svg" alt="DARE Schools — Digital Academic Repository and Education, Schools Edition" width={620} height={156} priority />
          </div>
          <p className="hero-tagline">Learn <i>•</i> Read <i>•</i> Practise <i>•</i> Prepare <i>•</i> Achieve</p>
          <form className="hero-search" onSubmit={(e) => { e.preventDefault(); document.getElementById("library")?.scrollIntoView({ behavior: "smooth" }); }}>
            <span>⌕</span><input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search textbooks, notes, past papers, and more..." aria-label="Search textbooks, notes and past papers"/><button type="submit">Search</button>
          </form>
        </div>
        <div className="hero-stamp"><span>✦</span><b>YOUR FUTURE<br/>STARTS HERE</b></div>
      </section>

      <nav className="quick-links" aria-label="Learning resources">
        {quickLinks.map((item) => <a key={item.label} href={item.href}><span>{item.icon}</span>{item.label}</a>)}
      </nav>

      <section className="school-paths" aria-label="Choose your school level">
        <article className="school-path primary-path" id="primary">
          <div className="path-photo primary-photo" role="img" aria-label="Primary school children reading a book together" />
          <div className="path-copy"><span className="path-kicker">START YOUR JOURNEY</span><h2>DARE Primary</h2><h3>Grade 1 – 7</h3><p>Textbooks, reading books, exercises, stories and teacher resources.</p><a href="#library">Enter Primary <b>→</b></a></div>
          <span className="path-icon">▤</span>
        </article>
        <article className="school-path secondary-path" id="secondary">
          <div className="path-photo secondary-photo" role="img" aria-label="High school learners working together on a laptop" />
          <div className="path-copy"><span className="path-kicker">TAKE THE NEXT STEP</span><h2>DARE High School</h2><h3>Form 1 – 6</h3><p>ZIMSEC-aligned textbooks, notes, past papers, model answers and AI tutoring.</p><a href="#library">Enter High School <b>→</b></a></div>
          <span className="path-icon">◆</span>
        </article>
      </section>

      <section className="subject-section" id="library">
        <div className="subject-heading"><span className="gold-bar"/><div><span className="subject-eyebrow">LEARN SOMETHING NEW EVERY DAY</span><h2>Explore Learning Resources</h2></div><span className="subject-count">ZIMBABWEAN CURRICULUM <b>✳</b></span></div>
        <div className="subject-filter">
          <button className={activeSubject === "All Subjects" ? "selected" : ""} onClick={() => setActiveSubject("All Subjects")}>All Subjects</button>
          {resources.map((r) => <button key={r.name} className={activeSubject === r.name ? "selected" : ""} onClick={() => setActiveSubject(r.name)}>{r.name}</button>)}
        </div>
        <div className="subject-grid">
          {filtered.map((r) => <button className="subject-card" key={r.name} onClick={() => setActiveSubject(r.name)}><span className={"subject-symbol "+r.color}>{r.icon}</span><b>{r.name}</b><small>{r.description}</small></button>)}
          {filtered.length === 0 && <p className="no-subjects">No subjects match that search. Try another keyword.</p>}
        </div>
      </section>

      <section className="school-promise" id="teachers">
        <div><span className="promise-kicker">A LIBRARY BUILT FOR OUR LEARNERS</span><h2>Local learning.<br/><em>Unlimited possibility.</em></h2><p>One welcoming place for learners and teachers to find trusted resources, build confidence and keep discovering.</p></div>
        <div className="promise-points"><p><b>01</b><span><strong>Curriculum-aware</strong><small>Organised for Zimbabwean primary and secondary school levels.</small></span></p><p><b>02</b><span><strong>Made for every screen</strong><small>Designed for phones, tablets, laptops and classroom displays.</small></span></p><p><b>03</b><span><strong>Learning with support</strong><small>Reading, revision and guided study in one growing library.</small></span></p></div>
      </section>

      <footer className="school-footer">
        <div className="footer-identity"><Image src="/dare-schools-logo-light.svg" alt="DARE Schools" width={220} height={56}/><span>Digital Academic Repository &amp; Education<br/><b>Schools Edition</b></span></div>
        <div className="footer-links"><b>QUICK LINKS</b><a href="#primary">Primary</a><a href="#secondary">High School</a><a href="#library">Library</a><a href="#past-papers">Past Papers</a><a href="#ai-tutor">AI Tutor</a><a href="#teachers">For Teachers</a></div>
        <div className="footer-about"><b>ABOUT DARE SCHOOLS</b><p>A Zimbabwean digital learning library for primary and secondary schools, providing quality educational resources for learners and teachers.</p></div>
        <div className="footer-social"><b>FOLLOW DARE SCHOOLS</b><div><a href="#youtube" aria-label="YouTube">▶</a><a href="#facebook" aria-label="Facebook">f</a><a href="#x" aria-label="X">𝕏</a><a href="#whatsapp" aria-label="WhatsApp">◉</a></div></div>
        <div className="footer-bottom"><span>© 2026 DARE Schools</span><span>AFRICAN KNOWLEDGE. OPEN FOR ALL.</span><span>Made for Zimbabwe. Open to Africa.</span></div>
      </footer>
    </main>
  );
}

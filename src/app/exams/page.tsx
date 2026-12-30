import type { Metadata } from "next";
import Link from "next/link";
import TopicChecklist from "./topic-checklist";

export const metadata: Metadata = {
  title: "O-Level exam prep",
  description: "Revise Form 3 and 4 Mathematics, Combined Science and English, topic by topic.",
  alternates: { canonical: "/exams" },
};

export default function ExamsPage() {
  return (
    <main className="school-library-page">
      <header className="library-topbar"><Link href="/" className="library-back">← Home</Link><nav aria-label="Learning"><Link href="/library">Library</Link><Link href="/bookshelf">My bookshelf</Link></nav></header>
      <section className="library-hero library-hero-compact">
        <span className="library-eyebrow">FORM 3 AND FORM 4</span>
        <h1>Get ready for <em>O-Level.</em></h1>
        <p>Pick a subject, revise one topic at a time and tick it off. Your progress stays on this device.</p>
      </section>
      <TopicChecklist />
      <section className="library-stewardship">
        <div><h2>Check the official syllabus</h2><p>These topic lists are a general revision guide, not an official ZIMSEC document. Ask your teacher and use the ZIMSEC syllabus to confirm exactly what your exam covers.</p></div>
        <a href="https://www5.zimsec.co.zw/syllabi/" target="_blank" rel="noopener noreferrer">ZIMSEC syllabuses ↗</a>
      </section>
    </main>
  );
}

import type { Metadata } from "next";
import TopicChecklist from "./topic-checklist";

export const metadata: Metadata = {
  title: "O-Level exam prep",
  description: "Revise Form 3 and 4 Mathematics, Combined Science and English, topic by topic.",
  alternates: { canonical: "/exams" },
};

export default function ExamsPage() {
  return (
    <main className="school-library-page">
      <section className="library-hero">
        <h1>O-Level exam prep</h1>
        <p>For Form 3 and Form 4. Pick a subject, revise one topic at a time and tick it off. Your progress stays on this device.</p>
      </section>
      <TopicChecklist />
      <section className="library-stewardship">
        <div><h2>Check the official syllabus</h2><p>These topic lists are a general revision guide, not an official ZIMSEC document. Ask your teacher and use the ZIMSEC syllabus to confirm exactly what your exam covers.</p></div>
        <a className="button button-quiet" href="https://www5.zimsec.co.zw/syllabi/" target="_blank" rel="noopener noreferrer">ZIMSEC syllabuses ↗</a>
      </section>
    </main>
  );
}

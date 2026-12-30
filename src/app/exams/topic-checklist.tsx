"use client";

import Link from "next/link";
import { libraryHref } from "@/lib/catalogue";
import { useRevisedTopics } from "@/lib/device-store";

const EXAM_SUBJECTS: { name: string; icon: string; shelf?: { slug: string; label: string }; topics: string[] }[] = [
  {
    name: "Mathematics", icon: "🔢",
    topics: [
      "Numbers and standard form", "Money and consumer arithmetic",
      "Sets", "Algebra and equations", "Graphs", "Geometry",
      "Area and volume", "Trigonometry", "Vectors", "Matrices",
      "Transformations", "Statistics", "Probability",
    ],
  },
  {
    name: "Combined Science", icon: "🧪", shelf: { slug: "learn", label: "Science books" },
    topics: [
      "Cells", "Plant nutrition", "Digestion and diet",
      "Respiration", "Reproduction", "Health and disease", "Ecosystems",
      "States of matter", "Acids, bases and salts", "Metals",
      "Forces and machines", "Energy", "Electricity and magnetism",
    ],
  },
  {
    name: "English Language", icon: "📖", shelf: { slug: "stories", label: "Novels to practise reading" },
    topics: [
      "Reading comprehension", "Summary writing",
      "Free composition", "Letters, reports and speeches",
      "Grammar and tenses", "Punctuation", "Vocabulary",
    ],
  },
];

export default function TopicChecklist() {
  const { topics: revised, toggle } = useRevisedTopics();
  return (
    <section className="library-results exam-subjects">
      {EXAM_SUBJECTS.map(({ name, icon, shelf, topics }) => {
        const done = topics.filter((topic) => revised.includes(`${name}/${topic}`)).length;
        return (
          <details className="exam-subject" key={name}>
            <summary><span aria-hidden="true">{icon}</span><h2>{name}</h2><small>{done} of {topics.length} revised</small></summary>
            <progress value={done} max={topics.length} aria-label={`${name} progress`} />
            {shelf && <div className="exam-links"><Link href={libraryHref({ shelf: shelf.slug })}>📚 {shelf.label}</Link></div>}
            <ul>
              {topics.map((topic) => {
                const id = `${name}/${topic}`;
                return (
                  <li key={id}>
                    <label><input type="checkbox" checked={revised.includes(id)} onChange={() => toggle(id)} />{topic}</label>
                  </li>
                );
              })}
            </ul>
          </details>
        );
      })}
    </section>
  );
}

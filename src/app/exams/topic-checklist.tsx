"use client";

import Link from "next/link";
import { libraryHref } from "@/lib/catalogue";
import { useRevisedTopics } from "@/lib/device-store";

// `search` holds the words sent to the library when they differ from the topic's name.
const EXAM_SUBJECTS: { name: string; subject: string; icon: string; topics: { name: string; search?: string }[] }[] = [
  {
    name: "Mathematics", subject: "Mathematics", icon: "🔢",
    topics: [
      { name: "Numbers and standard form", search: "standard form" }, { name: "Money and consumer arithmetic", search: "consumer arithmetic" },
      { name: "Sets" }, { name: "Algebra and equations", search: "algebra" }, { name: "Graphs" }, { name: "Geometry" },
      { name: "Area and volume", search: "mensuration" }, { name: "Trigonometry" }, { name: "Vectors" }, { name: "Matrices" },
      { name: "Transformations" }, { name: "Statistics" }, { name: "Probability" },
    ],
  },
  {
    name: "Combined Science", subject: "Combined Science", icon: "🧪",
    topics: [
      { name: "Cells" }, { name: "Plant nutrition", search: "photosynthesis" }, { name: "Digestion and diet", search: "digestion" },
      { name: "Respiration" }, { name: "Reproduction" }, { name: "Health and disease", search: "disease" }, { name: "Ecosystems" },
      { name: "States of matter", search: "matter" }, { name: "Acids, bases and salts", search: "acids bases" }, { name: "Metals" },
      { name: "Forces and machines", search: "forces" }, { name: "Energy" }, { name: "Electricity and magnetism", search: "electricity" },
    ],
  },
  {
    name: "English Language", subject: "English", icon: "📖",
    topics: [
      { name: "Reading comprehension", search: "comprehension" }, { name: "Summary writing", search: "summary" },
      { name: "Free composition", search: "composition" }, { name: "Letters, reports and speeches", search: "letter writing" },
      { name: "Grammar and tenses", search: "grammar" }, { name: "Punctuation" }, { name: "Vocabulary" },
    ],
  },
];

export default function TopicChecklist() {
  const { topics: revised, toggle } = useRevisedTopics();
  return (
    <section className="library-results exam-subjects">
      {EXAM_SUBJECTS.map(({ name, subject, icon, topics }) => {
        const done = topics.filter((topic) => revised.includes(`${name}/${topic.name}`)).length;
        return (
          <details className="exam-subject" key={name}>
            <summary><span aria-hidden="true">{icon}</span><h2>{name}</h2><small>{done} of {topics.length} revised</small></summary>
            <progress value={done} max={topics.length} aria-label={`${name} progress`} />
            <div className="exam-links">
              <Link href={libraryHref({ subject, level: "Form 4", kind: "past-papers" })}>✏️ Past papers</Link>
              <Link href={libraryHref({ subject, level: "Form 4", kind: "study-guides" })}>🧭 Study guides</Link>
              <Link href={libraryHref({ subject, level: "Form 4", kind: "textbooks" })}>📚 Textbooks</Link>
            </div>
            <ul>
              {topics.map((topic) => {
                const id = `${name}/${topic.name}`;
                return (
                  <li key={id}>
                    <label><input type="checkbox" checked={revised.includes(id)} onChange={() => toggle(id)} />{topic.name}</label>
                    <Link href={libraryHref({ subject, query: topic.search ?? topic.name })} aria-label={`Find books on ${topic.name}`}>Find books →</Link>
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

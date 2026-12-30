import Link from "next/link";

export default function ComingSoon({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <main className="school-workspace">
      <section className="workspace-card coming-soon">
        <span className="workspace-eyebrow">COMING SOON</span>
        <h1>{title}</h1>
        <p>{children}</p>
        <div className="button-row">
          <Link className="button" href="/library">Browse the library</Link>
          <Link className="button button-quiet" href="/exams">Start exam prep</Link>
        </div>
      </section>
    </main>
  );
}

import Image from "next/image";
import Link from "next/link";

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div>
        <Image src="/dare-schools-logo-light.svg" alt="DARE Schools" width={168} height={42} />
        <p>Made for Zimbabwe. Open to all.</p>
      </div>
      <nav aria-label="Learn"><b>Learn</b><Link href="/library">Library</Link><Link href="/exams">Exam prep</Link><Link href="/bookshelf">My books</Link><a href="https://bernice.dare.co.zw" target="_blank" rel="noopener noreferrer">Bernice AI tutor ↗</a></nav>
      <nav aria-label="Teach"><b>Teach</b><Link href="/teacher">Teacher workspace</Link><Link href="/lessons">Teacher lessons</Link><Link href="/classes">Online classes</Link></nav>
      <nav aria-label="Trust"><b>Trust</b><Link href="/privacy">Privacy</Link><Link href="/safety">Child safety</Link><a href="https://library.dare.co.zw/terms" target="_blank" rel="noopener noreferrer">Copyright ↗</a></nav>
      <small>© 2026 DARE Schools. Books from Project Gutenberg and LibriVox.</small>
    </footer>
  );
}

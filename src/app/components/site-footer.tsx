import Image from "next/image";
import Link from "next/link";
import { accountsEnabled } from "@/lib/accounts";

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div>
        <Image src="/dare-schools-logo-light.svg" alt="DARE Schools" width={168} height={42} />
        <p>Made for Zimbabwe. Open to all.</p>
      </div>
      <nav aria-label="Learn"><b>Learn</b><Link href="/library">Library</Link><Link href="/exams">Exam prep</Link><Link href="/bookshelf">My books</Link></nav>
      {accountsEnabled && <nav aria-label="Teach"><b>Teach</b><Link href="/teacher">Teacher workspace</Link><Link href="/lessons">Teacher lessons</Link><Link href="/classes">Online classes</Link></nav>}
      <nav aria-label="Safety"><b>Safety</b><a href="tel:116">Childline: call 116 free</a><Link href="/safety">Stay safe</Link><Link href="/privacy">Privacy</Link><a href="https://library.dare.co.zw/terms" target="_blank" rel="noopener noreferrer">Copyright ↗</a></nav>
      <small>© 2026 DARE Schools. Books and activities belong to their makers.</small>
    </footer>
  );
}

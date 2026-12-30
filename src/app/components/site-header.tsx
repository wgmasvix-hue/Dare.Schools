"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { accountsEnabled } from "@/lib/accounts";

const PAGES = [
  { href: "/", label: "Home", icon: "🏠" },
  { href: "/library", label: "Library", icon: "📚" },
  { href: "/exams", label: "Exam prep", icon: "🎯" },
  { href: "/bookshelf", label: "My books", icon: "⭐" },
  ...(accountsEnabled ? [{ href: "/classes", label: "Classes", icon: "🧑‍🏫" }] : []),
];

export default function SiteHeader() {
  const pathname = usePathname();
  return (
    <>
      <a className="skip-link" href="#content">Skip to content</a>
      <header className="site-header">
        <Link className="site-brand" href="/"><Image src="/dare-schools-logo.svg" alt="DARE Schools home" width={168} height={42} priority /></Link>
        {/* On phones this same menu becomes a bar at the bottom of the screen. */}
        <nav className="site-nav" aria-label="Main">
          {PAGES.map((page) => (
            <Link key={page.href} href={page.href} aria-current={pathname === page.href ? "page" : undefined}>
              <span aria-hidden="true">{page.icon}</span>{page.label}
            </Link>
          ))}
          <a href="https://bernice.dare.co.zw" target="_blank" rel="noopener noreferrer"><span aria-hidden="true">🦉</span>Bernice</a>
        </nav>
        {accountsEnabled && <Link className="button site-signin" href="/auth">Sign in</Link>}
      </header>
    </>
  );
}

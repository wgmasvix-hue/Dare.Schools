import type { Metadata } from "next";
import { Suspense } from "react";
import LibrarySearch from "./library-search";

export const metadata: Metadata = {
  title: "Library",
  description: "Find textbooks, past papers, study guides and story books for Grade 1 to Form 6.",
  alternates: { canonical: "/library" },
};

export default function LibraryPage() {
  return <Suspense fallback={<main className="school-library-page"><p className="library-message">Opening the library…</p></main>}><LibrarySearch /></Suspense>;
}

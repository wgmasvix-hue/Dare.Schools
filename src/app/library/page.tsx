import type { Metadata } from "next";
import { Suspense } from "react";
import LibrarySearch from "./library-search";

export const metadata: Metadata = {
  title: "Library",
  description: "Free stories in ChiShona, isiNdebele and English, picture books, textbooks, science activities and audiobooks, plus links to official Cambridge past papers.",
  alternates: { canonical: "/library" },
};

export default function LibraryPage() {
  return <Suspense fallback={<main className="school-library-page"><p className="library-message">Opening the library…</p></main>}><LibrarySearch /></Suspense>;
}

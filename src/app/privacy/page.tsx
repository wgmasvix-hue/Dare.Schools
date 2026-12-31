import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy",
  description: "What DARE Schools does and does not know about you.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPolicy() {
  return (
    <main className="legal-page">
      <article>
        <h1>Privacy</h1>
        <p><b>Last updated:</b> 31 December 2026</p>

        <h2>The short version</h2>
        <p>You do not need an account. We do not ask for your name, age, school or phone number. We have no adverts and no trackers, and we do not sell information.</p>

        <h2>What stays on your device</h2>
        <p>Your saved books and exam progress are kept only in your browser. We cannot see them. Anyone else who uses the same device and browser can. Clearing your browser’s data for this site removes them.</p>

        <h2>What our hosting company sees</h2>
        <p>Vercel hosts this website. Like every web host, it receives your internet address, your browser type and the pages you open, and may keep them for a short time in its logs. The words you search for can be part of a page’s address, so please do not type private things into the search box.</p>

        <h2>Other websites</h2>
        <p>Books, activities, past papers and syllabuses open on other websites, such as African Storybook, Book Dash, Siyavula, OpenStax, PhET, Project Gutenberg, LibriVox, Cambridge International and ZIMSEC. Each has its own privacy rules, and some count their visitors or offer accounts. You do not need an account to read what we link to. We do not tell them which page you came from.</p>

        <h2>Children</h2>
        <p>DARE Schools is made for children, so we ask for no personal information. If we ever offer accounts, we will ask a parent or guardian first and update this page. See <Link href="/safety">Stay safe</Link> for help and advice.</p>

        <h2>Questions</h2>
        <p>We are still setting up a privacy contact and will publish it here.</p>
      </article>
    </main>
  );
}

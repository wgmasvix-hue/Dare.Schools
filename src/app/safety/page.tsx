import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Stay safe",
  description: "How to get help, stay safe online, and what DARE Schools does to protect children.",
  alternates: { canonical: "/safety" },
};

export default function ChildSafety() {
  return (
    <main className="legal-page">
      <article>
        <h1>Stay safe</h1>

        <section className="help-now">
          <h2>Need help now?</h2>
          <p>If someone hurts you, scares you or asks you to keep a bad secret, it is not your fault. Tell an adult you trust.</p>
          <p>You can also call <b>Childline Zimbabwe</b>. It is free, private and open day and night.</p>
          <a className="button" href="tel:116">📞 Call 116</a>
          <p>If you are in danger, go to a safe adult or the nearest police station.</p>
        </section>

        <h2>Staying safe online</h2>
        <ul>
          <li>Keep your name, address, phone number, school and passwords private.</li>
          <li>Never send photos of yourself to someone you only know online.</li>
          <li>Never agree to meet someone you only know online.</li>
          <li>If a page or message upsets you, close it and tell an adult.</li>
        </ul>

        <h2>What we do to protect children</h2>
        <ul>
          <li>There are no accounts, chats, comments or messages, so nobody can contact a child here.</li>
          <li>There are no adverts, and we do not use trackers.</li>
          <li>Saved books and exam progress stay on the child’s own device.</li>
          <li>We choose each book for the library and add a note when something is difficult.</li>
          <li>Before a child opens another website, we remind them how to stay safe there.</li>
        </ul>

        <h2>For parents and teachers</h2>
        <ul>
          <li>Books, audiobooks, activities and past papers open on other websites, which we do not control. Those websites also hold material for adults, so please sit with younger children.</li>
          <li>Use “Only books for primary school” in the library for younger readers. The suggested forms are a guide, so look at a book first.</li>
          <li>We removed the link to the Bernice AI tutor because Bernice is only for people aged 18 and over.</li>
        </ul>

        <h2>Report a problem with this site</h2>
        <p>We are still setting up our own reporting contact and will publish it here. Until then, tell a parent or teacher about a page or book that worries you. If a child may be in danger, call 116.</p>
      </article>
    </main>
  );
}

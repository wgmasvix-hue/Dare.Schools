import Link from "next/link";

export const metadata = {
  title: "Child Safety Standards | DARE Schools",
  description: "Child safety and reporting standards for DARE Schools.",
};

export default function ChildSafety() {
  return <main className="legal-page">
    <Link href="/" className="legal-back">← DARE Schools</Link>
    <article>
      <p className="legal-eyebrow">SAFE LEARNING</p>
      <h1>Child Safety Standards</h1>
      <p>DARE Schools is designed to support school learning. Children deserve a safe, respectful and age-appropriate experience online.</p>
      <h2>Our standards</h2>
      <ul>
        <li>Learning content should be suitable for the learner&apos;s school level and age.</li>
        <li>DARE Schools does not provide public learner-to-learner messaging, anonymous chat rooms, dating or stranger-discovery features.</li>
        <li>Learners should never be asked to share passwords, home addresses, phone numbers, precise location or private family information.</li>
        <li>Parents, guardians and teachers should supervise younger learners&apos; use of online AI tutoring and external links.</li>
        <li>Content that appears unsafe, exploitative, abusive, discriminatory or inappropriate for children should be reported to the service operator.</li>
      </ul>
      <h2>Reporting a concern</h2>
      <p>Parents, guardians, teachers and learners can report a child-safety concern through the contact details published on the official DARE website. Include the page or resource involved and a short description. Do not include a child&apos;s sensitive personal details.</p>
      <h2>AI learning support</h2>
      <p>AI tutoring is an educational aid, not a substitute for a teacher, parent, guardian or professional. Learners should use it for schoolwork and avoid entering personal or confidential information. Adults should review AI-generated material and external resources.</p>
      <p className="legal-warning"><b>Release note:</b> Before Google Play submission, the operator must publish a monitored child-safety reporting contact and test the complete reporting and escalation process. This page is a policy foundation, not proof that a staffed response process is already operating.</p>
    </article>
  </main>;
}

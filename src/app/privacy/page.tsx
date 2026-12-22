import Link from "next/link";

export const metadata = {
  title: "Privacy Policy | DARE Schools",
  description: "How DARE Schools handles learner, teacher and visitor information.",
};

export default function PrivacyPolicy() {
  return <main className="legal-page">
    <Link href="/" className="legal-back">← DARE Schools</Link>
    <article>
      <p className="legal-eyebrow">PRIVACY & TRUST</p>
      <h1>Privacy Policy</h1>
      <p><b>Effective date:</b> 22 December 2026</p>
      <p>DARE Schools is a Zimbabwe-focused learning and resource-discovery service for learners, families, teachers and schools. We aim to collect only information needed to operate the service and protect learners&apos; privacy.</p>
      <h2>Information handled by the service</h2>
      <ul>
        <li><b>Search requests:</b> when you search the DARE bookshelf, the search terms and filters are sent to the DARE Digital Library service to retrieve catalogue records.</li>
        <li><b>Technical information:</b> our hosting and security providers may process standard request information such as IP address, browser type, device information and diagnostic logs to deliver and protect the service.</li>
        <li><b>External services:</b> when you open Bernice AI Tutor or the DARE Digital Library, those services process your interaction under their own privacy terms. Do not submit a child&apos;s full name, home address, phone number, school ID, password or other sensitive personal information in a learning prompt.</li>
      </ul>
      <h2>Children and families</h2>
      <p>DARE Schools is designed for school-age learners. Parents, guardians and teachers should guide younger learners&apos; use. We do not ask learners to publish personal contact details or precise location. The service must not be used to contact strangers or share private information.</p>
      <h2>How information is used</h2>
      <p>Information is used to provide search results, maintain service reliability, prevent abuse, diagnose technical problems and improve learning access. We do not sell personal information. We do not use advertising trackers in this website experience.</p>
      <h2>Storage, sharing and retention</h2>
      <p>DARE Schools does not currently provide learner accounts or a personal profile store on this website. Search requests are forwarded to the central DARE repository. Hosting, security and repository operators may retain technical logs for operational and legal purposes. External services have their own retention and data practices.</p>
      <h2>Your choices and requests</h2>
      <p>Parents, guardians, learners and educators may request information about data handling or ask for a privacy concern to be reviewed by contacting the DARE Schools operator through the contact details published on the official DARE website. Do not send passwords or sensitive child information in a support request.</p>
      <h2>Third-party links</h2>
      <p>DARE Schools links to external learning and repository services. Their content, security and privacy practices are governed by their own policies. Review those policies before submitting information.</p>
      <h2>Policy updates</h2>
      <p>We may update this policy when features or data practices change. The effective date above will be revised when a new version is published.</p>
      <p className="legal-warning"><b>Release note:</b> Before Google Play submission, the operator must add a verified legal entity name, a monitored privacy contact address, and confirm actual hosting, analytics, AI-provider and repository log-retention practices. The published policy and Play Console Data safety declaration must match the production app.</p>
    </article>
  </main>;
}

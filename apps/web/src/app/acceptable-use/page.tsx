import LegalLayout from "@/components/LegalLayout";

export const metadata = { title: "Acceptable Use — Karibu" };

export default function AcceptableUse() {
  return (
    <LegalLayout title="Acceptable Use Policy" updated="27 November 2026">
      <p>You agree not to use Karibu to:</p>
      <ul>
        <li>Submit false, misleading or fraudulent information or reviews.</li>
        <li>Impersonate another person or provider.</li>
        <li>Attempt to access, scrape or modify data you do not own.</li>
        <li>Interfere with, disrupt or overload the Service.</li>
        <li>Use the Service for unlawful purposes or to harass others.</li>
        <li>Upload malicious code or attempt security breaches.</li>
      </ul>
      <p style={{ marginTop: 16 }}>Violations may result in suspension or termination of your account and, where applicable, referral to authorities.</p>
      <p>Report abuse to <a href="mailto:support@karibu.app">support@karibu.app</a>.</p>
    </LegalLayout>
  );
}
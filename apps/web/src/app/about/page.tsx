import LegalLayout from "@/components/LegalLayout";

export const metadata = { title: "About — Karibu" };

export default function About() {
  return (
    <LegalLayout title="About Karibu" updated="27 November 2026">
      <p style={{ color: "#3f5e53", fontSize: 13, marginBottom: 16 }}>Built for Kakuma</p>
      <p>Karibu is a local services platform connecting residents and visitors in Kakuma with verified hotels, clinics and hospitals. We believe everyone should be able to find trusted care and accommodation quickly — and book it with a tap.</p>
      <p style={{ marginTop: 12 }}>We verify providers before they go live, support M-Pesa payments, and put emergency services first. Karibu is built by a small team passionate about making essential services accessible.</p>
      <p style={{ marginTop: 12 }}>Questions or feedback? Reach us at <a href="mailto:support@karibu.app">support@karibu.app</a>.</p>
    </LegalLayout>
  );
}
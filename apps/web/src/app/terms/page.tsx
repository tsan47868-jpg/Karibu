import LegalLayout from "@/components/LegalLayout";

export const metadata = { title: "Terms & Conditions — Karibu" };

export default function Terms() {
  return (
    <LegalLayout title="Terms & Conditions" updated="27 November 2026">
      <h2>1. Acceptance of terms</h2>
      <p>By creating an account or using Karibu (&ldquo;the Service&rdquo;), you agree to these Terms &amp; Conditions. If you do not agree, do not use the Service.</p>

      <h2>2. The Service</h2>
      <p>Karibu connects users with verified hotels, clinics and hospitals in and around Kakuma. You can search, save favourites, book rooms or appointments, and pay via M-Pesa. Karibu is a platform only and is not itself a healthcare or hospitality provider.</p>

      <h2>3. Accounts</h2>
      <p>You must provide accurate information when signing up. You are responsible for keeping your credentials confidential and for all activity under your account. You must be at least 18 years old, or have parental consent, to use paid features.</p>

      <h2>4. Bookings &amp; payments</h2>
      <p>Bookings are confirmed only after successful payment or, where offered, pay-at-facility. Prices are shown in Kenyan Shillings (KES) and may include a deposit (e.g. 30% for hotels). M-Pesa payments are processed via Safaricom STK push; Karibu is not responsible for delays caused by the payment provider.</p>
      <p>Cancellation terms vary by provider and are shown at booking time. Refunds, where applicable, are issued to the original payment method.</p>

      <h2>5. Provider listings</h2>
      <p>Providers are verified before listing, but Karibu does not guarantee the accuracy of all information, availability, or quality of service. Reviews are submitted by users and reflect individual experience.</p>

      <h2>6. Emergency use</h2>
      <p>The emergency screen provides 999/112 shortcuts and nearby facilities. It is not a substitute for professional emergency services. Always call emergency services first.</p>

      <h2>7. Acceptable use</h2>
      <p>You may not misuse the Service, submit false information, attempt to access other users&rsquo; data, or interfere with the platform. See our Acceptable Use Policy for details.</p>

      <h2>8. Limitation of liability</h2>
      <p>To the maximum extent permitted by law, Karibu is not liable for indirect, incidental or consequential damages arising from use of the Service, including missed appointments, provider no-shows, or payment delays.</p>

      <h2>9. Changes</h2>
      <p>We may update these terms from time to time. Continued use after changes constitutes acceptance. Material changes will be communicated via the app.</p>

      <h2>10. Contact</h2>
      <p>Questions about these terms: <a href="mailto:support@karibu.app" style={{ color: "#0b5a41" }}>support@karibu.app</a>.</p>
    </LegalLayout>
  );
}
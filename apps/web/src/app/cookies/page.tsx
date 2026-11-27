import LegalLayout from "@/components/LegalLayout";

export const metadata = { title: "Cookie Policy — Karibu" };

export default function Cookies() {
  return (
    <LegalLayout title="Cookie Policy" updated="27 November 2026">
      <h2>What are cookies</h2>
      <p>Cookies are small text files stored on your device. We use cookies and similar technologies (local storage) to keep you signed in, remember preferences, and understand how the Service is used.</p>

      <h2>Types we use</h2>
      <ul>
        <li><strong>Essential:</strong> required for authentication and core functionality. Cannot be disabled.</li>
        <li><strong>Preference:</strong> remember your settings such as saved places and filters.</li>
        <li><strong>Analytics:</strong> help us understand usage and improve the product.</li>
      </ul>

      <h2>Third parties</h2>
      <p>Some cookies are set by third parties such as Mapbox (maps) and our analytics providers. These are governed by their own policies.</p>

      <h2>Managing cookies</h2>
      <p>You can control cookies through your browser settings. Disabling essential cookies may prevent the Service from working correctly.</p>

      <h2>Contact</h2>
      <p>Cookie questions: <a href="mailto:support@karibu.app">support@karibu.app</a>.</p>
    </LegalLayout>
  );
}
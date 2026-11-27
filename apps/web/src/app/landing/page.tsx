import Link from "next/link";
import Icon from "@/components/Icon";
import Footer from "@/components/Footer";

const features = [
  { icon: "search", title: "Find care & stays nearby", body: "Verified hotels, clinics and hospitals within 5 km of Kakuma." },
  { icon: "calendar", title: "Book in seconds", body: "Pick a room or doctor, choose a time, and confirm with M-Pesa." },
  { icon: "heart", title: "Save your favourites", body: "Keep a shortlist of places you trust for next time." },
  { icon: "shield", title: "Verified providers", body: "Every listing is checked before it goes live." },
  { icon: "emergency", title: "Emergency first", body: "999/112 and nearby emergency facilities, no sign-in required." },
  { icon: "bell", title: "Stay in the loop", body: "Booking, payment and reminder notifications in one inbox." },
];

export default function Landing() {
  return (
    <main style={{ minHeight: "100vh", background: "linear-gradient(165deg,#e4f7ec 0%,#cfefdd 55%,#e8f8f0 100%)", color: "#0b3b2e", fontFamily: "Inter, system-ui, sans-serif" }}>
      <header style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "20px 24px", maxWidth: 1120, margin: "0 auto" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <span style={{ width: 36, height: 36, borderRadius: 12, background: "linear-gradient(135deg,#17805e,#3fd39b)", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff" }}>
            <Icon name="building" size={18} />
          </span>
          <span style={{ fontFamily: "Space Grotesk, Inter, sans-serif", fontWeight: 700, fontSize: 22, letterSpacing: -0.5 }}>Karibu</span>
        </div>
        <nav style={{ display: "flex", gap: 12, alignItems: "center" }}>
          <Link href="/search" style={{ color: "#0b5a41", fontWeight: 600, textDecoration: "none", fontSize: 14 }}>Explore</Link>
          <Link href="/" style={{ height: 40, padding: "0 16px", fontSize: 13, borderRadius: 999, background: "#0f4a38", color: "#fff", textDecoration: "none", display: "inline-flex", alignItems: "center" }}>Launch app</Link>
        </nav>
      </header>

      <section style={{ maxWidth: 1120, margin: "0 auto", padding: "40px 24px 20px", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 40, alignItems: "center" }}>
        <div>
          <p style={{ fontSize: 12, fontWeight: 700, color: "#0b5a41", textTransform: "uppercase", letterSpacing: "0.12em", marginBottom: 10 }}>Karibu · Kakuma</p>
          <h1 style={{ fontFamily: "Space Grotesk, Inter, sans-serif", fontSize: 52, lineHeight: 1.05, fontWeight: 700, letterSpacing: -1, marginBottom: 16 }}>
            Find care &amp; stays around you.
          </h1>
          <p style={{ fontSize: 17, color: "#3f5e53", lineHeight: 1.5, marginBottom: 24, maxWidth: 480 }}>
            Karibu connects you to verified hotels, clinics and hospitals in Kakuma — book a room or an appointment in seconds, pay with M-Pesa, and get confirmation by SMS.
          </p>
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
            <Link href="/" style={{ height: 52, padding: "0 24px", borderRadius: 999, background: "#0f4a38", color: "#fff", fontWeight: 700, textDecoration: "none", display: "inline-flex", alignItems: "center", gap: 8, boxShadow: "0 14px 28px rgba(15,74,56,0.32)" }}>
              <Icon name="search" size={18} /> Get started
            </Link>
            <Link href="/emergency" style={{ height: 52, padding: "0 24px", borderRadius: 999, background: "rgba(255,255,255,0.55)", border: "1px solid rgba(255,255,255,0.8)", color: "#b42318", fontWeight: 700, textDecoration: "none", display: "inline-flex", alignItems: "center", gap: 8 }}>
              <Icon name="emergency" size={18} /> Emergency
            </Link>
            <a href="/karibu.apk" download style={{ height: 52, padding: "0 24px", borderRadius: 999, background: "#1a7f5a", color: "#fff", fontWeight: 700, textDecoration: "none", display: "inline-flex", alignItems: "center", gap: 8, boxShadow: "0 14px 28px rgba(15,74,56,0.32)" }}>
              <Icon name="phone" size={18} /> Download Android APK
            </a>
          </div>
        </div>
        <div style={{ display: "flex", justifyContent: "center" }}>
          <div style={{ width: 320, height: 640, borderRadius: 40, background: "linear-gradient(150deg,#0b4a37,#3fd39b)", boxShadow: "0 30px 60px rgba(15,74,56,0.3)", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontSize: 64 }}>
            <Icon name="building" size={96} />
          </div>
        </div>
      </section>

      <section style={{ maxWidth: 1120, margin: "0 auto", padding: "0 24px 40px" }}>
        <div style={{ background: "rgba(255,255,255,0.46)", border: "1px solid rgba(255,255,255,0.8)", borderRadius: 24, padding: 24, boxShadow: "0 10px 30px rgba(15,74,56,0.08)", backdropFilter: "blur(18px)", display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: 20 }}>
          <div>
            <h2 style={{ fontFamily: "Space Grotesk, Inter, sans-serif", fontSize: 24, fontWeight: 700, letterSpacing: -0.5, marginBottom: 6 }}>Get the Karibu mobile app</h2>
            <p style={{ color: "#3f5e53", fontSize: 14, maxWidth: 420 }}>Book care and stays on the go. Download the app for iOS and Android.</p>
          </div>
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
            <a href="https://apps.apple.com/app/karibu/id0000000000" target="_blank" rel="noopener noreferrer" aria-label="Download on the App Store" style={{ height: 52, padding: "0 20px", borderRadius: 14, background: "#0b3b2e", color: "#fff", fontWeight: 700, textDecoration: "none", display: "inline-flex", alignItems: "center", gap: 10, boxShadow: "0 8px 18px rgba(11,59,46,0.25)" }}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z" /></svg>
              Download on the App Store
            </a>
            <a href="https://play.google.com/store/apps/details?id=com.karibu.app" target="_blank" rel="noopener noreferrer" aria-label="Download on Google Play" style={{ height: 52, padding: "0 20px", borderRadius: 14, background: "#0b3b2e", color: "#fff", fontWeight: 700, textDecoration: "none", display: "inline-flex", alignItems: "center", gap: 10, boxShadow: "0 8px 18px rgba(11,59,46,0.25)" }}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M3.6 2.2a1 1 0 0 1 1.1-.2l12.7 7.3-3.1 3.1L3.6 2.2zM2.4 3.3v17.4L13.1 10 2.4 3.3zM3.6 21.8l10.7-9.6 3.1 3.1L4.7 22a1 1 0 0 1-1.1-.2zM17.9 12.5l2.9-1.7a1 1 0 0 0 0-1.7l-2.9-1.7-3.4 2.5 3.4 2.6z" /></svg>
              Download on Google Play
            </a>
            <a href="/karibu.apk" download aria-label="Download APK file" style={{ height: 52, padding: "0 20px", borderRadius: 14, background: "rgba(255,255,255,0.7)", border: "1px solid rgba(255,255,255,0.9)", color: "#0f4a38", fontWeight: 700, textDecoration: "none", display: "inline-flex", alignItems: "center", gap: 10, boxShadow: "0 8px 18px rgba(15,74,56,0.12)" }}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 3v12M8 11l4 4 4-4M5 21h14" /></svg>
              Download APK
            </a>
          </div>
        </div>
      </section>

      <section style={{ maxWidth: 1120, margin: "0 auto", padding: "40px 24px 60px" }}>
        <h2 style={{ fontFamily: "Space Grotesk, Inter, sans-serif", fontSize: 30, fontWeight: 700, letterSpacing: -0.5, marginBottom: 8 }}>Everything you need, in one place.</h2>
        <p style={{ color: "#3f5e53", marginBottom: 28, maxWidth: 560 }}>From discovery to payment, Karibu handles the whole journey for both guests and providers.</p>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 16 }}>
          {features.map((f) => (
            <div key={f.title} style={{ background: "rgba(255,255,255,0.46)", border: "1px solid rgba(255,255,255,0.8)", borderRadius: 24, padding: 20, boxShadow: "0 10px 30px rgba(15,74,56,0.08)", backdropFilter: "blur(18px)" }}>
              <div style={{ width: 44, height: 44, borderRadius: 16, background: "rgba(255,255,255,0.6)", border: "1px solid rgba(255,255,255,0.85)", display: "flex", alignItems: "center", justifyContent: "center", color: "#0f4a38", marginBottom: 12 }}>
                <Icon name={f.icon} size={20} />
              </div>
              <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 6 }}>{f.title}</h3>
              <p style={{ fontSize: 13, color: "#3f5e53", lineHeight: 1.45 }}>{f.body}</p>
            </div>
          ))}
        </div>
      </section>

      <Footer />
    </main>
  );
}
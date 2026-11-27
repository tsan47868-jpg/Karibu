import Link from "next/link";
import Icon from "@/components/Icon";
import Footer from "@/components/Footer";

const features = [
  { icon: "search", title: "Find care & stays nearby", body: "Verified hotels, clinics and hospitals within 5 km of Kakuma." },
  { icon: "calendar", title: "Book in seconds", body: "Pick a room or doctor, choose a time, and confirm with M-Pesa." },
  { icon: "menu", title: "Browse menus & prices", body: "See priced menus, clinic services and hotel rooms with photos before you book." },
  { icon: "heart", title: "Follow what matters", body: "Follow hotels, clinics, hospitals and service offers to get updates." },
  { icon: "verified", title: "Trust at a glance", body: "Compare verified listings and follower counts before you choose a provider." },
  { icon: "emergency", title: "Emergency first", body: "999/112 and nearby emergency facilities, no sign-in required." },
];

export default function Landing() {
  return (
    <main className="landing-page">
      <header className="landing-nav">
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <span className="landing-brand-mark">
            <Icon name="building" size={18} />
          </span>
          <span className="landing-brand">Karibu</span>
        </div>
        <nav className="landing-nav-links">
          <Link href="/search" className="landing-explore">Explore</Link>
          <Link href="/" className="landing-launch">Launch app</Link>
        </nav>
      </header>

      <section className="landing-hero">
        <div className="landing-hero-glow" aria-hidden="true" />
        <div className="landing-hero-top">
          <p className="landing-kicker"><span /> Kakuma, Kenya <b>·</b> Your neighborhood guide</p>
          <span className="landing-hero-number">01 <i /> NEARBY</span>
        </div>

        <h1 className="landing-display">
          <span className="landing-title-line landing-title-line-one">Find care</span>
          <span className="landing-title-line landing-title-line-two">&amp; stays</span>
          <span className="landing-title-line landing-title-line-three landing-display-last">close by.</span>
        </h1>

        <div className="landing-visual" aria-hidden="true">
          <div className="landing-orbit landing-orbit-one" />
          <div className="landing-orbit landing-orbit-two" />
          <div className="landing-phone">
            <div className="landing-phone-top">
              <span className="landing-phone-logo"><Icon name="building" size={14} /></span>
              <span><b>Karibu</b><small>Kakuma, Kenya</small></span>
              <span className="landing-phone-menu"><Icon name="menu" size={17} /></span>
            </div>
            <div className="landing-map">
              <span className="landing-map-road landing-map-road-one" />
              <span className="landing-map-road landing-map-road-two" />
              <span className="landing-map-road landing-map-road-three" />
              <span className="landing-map-pin landing-map-pin-one"><Icon name="clinic" size={15} /></span>
              <span className="landing-map-pin landing-map-pin-two"><Icon name="hotel" size={15} /></span>
              <span className="landing-map-current"><i /></span>
              <span className="landing-map-label">KAKUMA</span>
            </div>
            <div className="landing-phone-results">
              <div><span className="landing-result-icon"><Icon name="verified" size={17} /></span><span><b>Find trusted places</b><small>Care and stays, all nearby</small></span></div>
              <span className="landing-result-arrow"><Icon name="chevron" size={16} /></span>
            </div>
          </div>
          <div className="landing-float-card landing-float-verified">
            <span className="landing-float-icon"><Icon name="shield" size={16} /></span>
            <span><b>Locally verified</b><small>Places you can trust</small></span>
          </div>
          <div className="landing-float-card landing-float-location">
            <Icon name="location" size={16} />
            <span>Right around you</span>
          </div>
        </div>

        <div className="landing-hero-bottom">
          <div className="landing-hero-copy">
            <p>Find your next step, close to home.</p>
            <span>Explore verified hotels, clinics and hospitals. Browse menus with prices and photos, follow places you trust, and pay with M-Pesa.</span>
            <div className="landing-hero-actions">
              <Link href="/" className="landing-cta"><Icon name="search" size={17} /> Get started <Icon name="chevron" size={16} /></Link>
              <Link href="/emergency" className="landing-emergency"><Icon name="emergency" size={16} /> Emergency</Link>
            </div>
          </div>
          <div className="landing-category-note">
            <span>ONE PLACE TO FIND</span>
            <div><Icon name="hotel" size={17} /> Stays</div>
            <div><Icon name="clinic" size={17} /> Care</div>
            <div><Icon name="verified" size={17} /> Trusted locally</div>
          </div>
        </div>
      </section>

      <section className="landing-download-section">
        <div className="landing-download-card" style={{ background: "rgba(255,255,255,0.46)", border: "1px solid rgba(255,255,255,0.8)", borderRadius: 24, padding: 24, boxShadow: "0 10px 30px rgba(15,74,56,0.08)", backdropFilter: "blur(18px)", display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: 20 }}>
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

      <section className="landing-features-section">
        <div className="landing-features-intro">
          <h2 style={{ fontFamily: "Space Grotesk, Inter, sans-serif", fontSize: 30, fontWeight: 700, letterSpacing: -0.5, marginBottom: 8 }}>Everything you need, in one place.</h2>
          <p style={{ color: "#3f5e53", marginBottom: 28, maxWidth: 560 }}>From discovery to payment, Karibu handles the whole journey for both guests and providers.</p>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 16 }}>
          {features.map((f, index) => (
            <div key={f.title} className="landing-feature-card" style={{ animationDelay: `${520 + index * 90}ms`, background: "rgba(255,255,255,0.46)", border: "1px solid rgba(255,255,255,0.8)", borderRadius: 24, padding: 20, boxShadow: "0 10px 30px rgba(15,74,56,0.08)", backdropFilter: "blur(18px)" }}>
              <div style={{ width: 44, height: 44, borderRadius: 16, background: "rgba(255,255,255,0.6)", border: "1px solid rgba(255,255,255,0.85)", display: "flex", alignItems: "center", justifyContent: "center", color: "#0f4a38", marginBottom: 12 }}>
                <Icon name={f.icon} size={20} />
              </div>
              <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 6 }}>{f.title}</h3>
              <p style={{ fontSize: 13, color: "#3f5e53", lineHeight: 1.45 }}>{f.body}</p>
            </div>
          ))}
        </div>
      </section>

      <div className="landing-footer-enter"><Footer /></div>
    </main>
  );
}
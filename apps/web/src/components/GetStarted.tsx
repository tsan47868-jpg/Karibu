"use client";
import Link from "next/link";
import Icon from "./Icon";

const features = [
  { icon: "search", title: "Find care & stays nearby", body: "Verified hotels, clinics and hospitals around Kakuma." },
  { icon: "calendar", title: "Book in seconds", body: "Reserve a room or an appointment and pay with M-Pesa." },
  { icon: "bell", title: "Follow what matters", body: "Follow providers and service offers to get updates." },
];

export default function GetStarted({ onStart }: { onStart: () => void }) {
  return (
    <div className="phone-frame get-started-frame">
      <div className="get-started-content" style={{ position: "relative", zIndex: 1, padding: "56px 20px 36px" }}>
        <div className="gs-rise get-started-brand" style={{ animationDelay: "0ms" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 18 }}>
            <span style={{ width: 36, height: 36, borderRadius: 12, background: "var(--ink-2)", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <Icon name="building" size={18} />
            </span>
            <span style={{ fontSize: 20, fontWeight: 700, color: "var(--ink)", flex: 1 }}>Karibu</span>
            <span className="tag tag-hotel">Kakuma</span>
          </div>
        </div>

        <div className="gs-rise gs-hero get-started-art" style={{ animationDelay: "70ms", height: 220, borderRadius: 28, background: "linear-gradient(150deg,#0b4a37,#3fd39b)", color: "#fff", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 14, marginBottom: 22 }}>
          <span style={{ display: "inline-flex", alignItems: "center", gap: 6, borderRadius: 999, padding: "6px 12px", background: "rgba(255,255,255,0.18)", fontSize: 12, fontWeight: 700 }}>
            <Icon name="verified" size={15} /> Verified local providers
          </span>
          <span className="gs-hero-icon"><Icon name="building" size={78} /></span>
          <span style={{ fontSize: 14, fontWeight: 600, opacity: 0.92 }}>Care and stays, close to you.</span>
        </div>

        <h1 className="h1 gs-rise get-started-title" style={{ marginBottom: 6, animationDelay: "150ms" }}>Welcome to Karibu</h1>
        <p className="small gs-rise get-started-description" style={{ lineHeight: 1.5, marginBottom: 20, animationDelay: "210ms" }}>
          Discover nearby places, book what you need, and keep your favourites in one place.
        </p>

        <div className="get-started-features" style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {features.map((f, i) => (
            <div key={f.title} className="gs-rise" style={{ animationDelay: `${280 + i * 80}ms` }}>
              <div className="gs-feature">
                <span className="gs-feature-icon">
                  <Icon name={f.icon} size={20} />
                </span>
                <div style={{ minWidth: 0 }}>
                  <div style={{ fontSize: 14, fontWeight: 700, color: "var(--ink)" }}>{f.title}</div>
                  <p className="small" style={{ marginTop: 2 }}>{f.body}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="gs-rise get-started-actions" style={{ marginTop: 22, animationDelay: "520ms" }}>
          <button onClick={onStart} className="btn btn-primary gs-primary" style={{ width: "100%", display: "flex", alignItems: "center", justifyContent: "center", gap: 8 }}>
            Get Started <Icon name="chevron" size={19} />
          </button>
        </div>
        <div className="gs-rise get-started-auth" style={{ animationDelay: "580ms" }}>
          <span>Already have an account?</span>
          <Link href="/sign-in">Log in</Link>
          <span aria-hidden="true">·</span>
          <Link href="/sign-up">Sign up</Link>
        </div>

        <div className="gs-rise get-started-skip" style={{ animationDelay: "620ms" }}>
          <button onClick={onStart} className="gs-skip" style={{ display: "block", margin: "0 auto", padding: "14px 10px", border: 0, background: "none", fontSize: 13, fontWeight: 600, cursor: "pointer" }}>
            Skip intro
          </button>
        </div>
      </div>
    </div>
  );
}

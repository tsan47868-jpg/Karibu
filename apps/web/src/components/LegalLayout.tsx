import Link from "next/link";
import Icon from "./Icon";
import Footer from "./Footer";

export default function LegalLayout({ title, updated, children }: { title: string; updated: string; children: React.ReactNode }) {
  return (
    <main style={{ minHeight: "100vh", background: "linear-gradient(165deg,#e4f7ec 0%,#cfefdd 55%,#e8f8f0 100%)", color: "#0b3b2e", fontFamily: "Inter, system-ui, sans-serif" }}>
      <header style={{ maxWidth: 900, margin: "0 auto", padding: "24px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <Link href="/landing" style={{ display: "inline-flex", alignItems: "center", gap: 6, color: "#0b5a41", fontWeight: 600, textDecoration: "none", fontSize: 14 }}>
          <Icon name="back" size={16} /> Back to Karibu
        </Link>
        <span style={{ fontFamily: "Space Grotesk, Inter, sans-serif", fontWeight: 700, fontSize: 18, letterSpacing: -0.5 }}>Karibu</span>
      </header>
      <section style={{ maxWidth: 900, margin: "0 auto", padding: "0 24px 40px" }}>
        <div style={{ background: "rgba(255,255,255,0.55)", border: "1px solid rgba(255,255,255,0.85)", borderRadius: 28, padding: "36px 40px", boxShadow: "0 16px 36px rgba(15,74,56,0.12), inset 0 1px 0 rgba(255,255,255,0.9)", backdropFilter: "blur(18px) saturate(165%)" }}>
          <h1 style={{ fontFamily: "Space Grotesk, Inter, sans-serif", fontSize: 36, fontWeight: 700, letterSpacing: -0.5, marginBottom: 6, color: "#0b3b2e" }}>{title}</h1>
          <p style={{ color: "#3f5e53", fontSize: 13, marginBottom: 24 }}>Last updated: {updated}</p>
          <style>{`
            .legal-content h2 { font-family: 'Space Grotesk', 'Inter', sans-serif; font-size: 20px; font-weight: 700; margin: 24px 0 8px; color: #0b3b2e; letter-spacing: -0.2px; }
            .legal-content p { margin: 0 0 12px; color: #3f5e53; }
            .legal-content ul { margin: 0 0 12px; padding-left: 22px; color: #3f5e53; }
            .legal-content li { margin-bottom: 6px; }
            .legal-content a { color: #0b5a41; font-weight: 600; }
          `}</style>
          <div className="legal-content" style={{ fontSize: 15, lineHeight: 1.75, color: "#0b3b2e" }}>{children}</div>
        </div>
      </section>
      <Footer />
    </main>
  );
}
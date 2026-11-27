"use client";
import Icon from "./Icon";

const features = [
  { icon: "search", title: "Find care & stays nearby", body: "Verified hotels, clinics and hospitals around Kakuma." },
  { icon: "calendar", title: "Book in seconds", body: "Reserve a room or an appointment and pay with M-Pesa." },
  { icon: "bell", title: "Follow what matters", body: "Follow providers and service offers to get updates." },
];

const cardStyle: React.CSSProperties = {
  background: "var(--glass)",
  border: "1px solid var(--glass-border)",
  borderRadius: 20,
  padding: 13,
  display: "flex",
  alignItems: "center",
  gap: 12,
};

export default function GetStarted({ onStart }: { onStart: () => void }) {
  return (
    <div className="phone-frame">
      <div style={{ position: "relative", zIndex: 1, padding: "56px 20px 36px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 18 }}>
          <span style={{ width: 36, height: 36, borderRadius: 12, background: "var(--ink-2)", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <Icon name="building" size={18} />
          </span>
          <span style={{ fontSize: 20, fontWeight: 700, color: "var(--ink)", flex: 1 }}>Karibu</span>
          <span className="tag tag-hotel">Kakuma</span>
        </div>

        <div style={{
          height: 220,
          borderRadius: 28,
          background: "linear-gradient(150deg,#0b4a37,#3fd39b)",
          color: "#fff",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 14,
          marginBottom: 22,
        }}>
          <span style={{ display: "inline-flex", alignItems: "center", gap: 6, borderRadius: 999, padding: "6px 12px", background: "rgba(255,255,255,0.18)", fontSize: 12, fontWeight: 700 }}>
            <Icon name="verified" size={15} /> Verified local providers
          </span>
          <Icon name="building" size={78} />
          <span style={{ fontSize: 14, fontWeight: 600, opacity: 0.92 }}>Care and stays, close to you.</span>
        </div>

        <h1 className="h1" style={{ marginBottom: 6 }}>Welcome to Karibu</h1>
        <p className="small" style={{ lineHeight: 1.5, marginBottom: 20 }}>
          Discover nearby places, book what you need, and keep your favourites in one place.
        </p>

        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {features.map((f) => (
            <div key={f.title} style={cardStyle}>
              <span style={{ width: 40, height: 40, borderRadius: 14, background: "#dff6ea", color: "var(--ink-2)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <Icon name={f.icon} size={20} />
              </span>
              <div style={{ minWidth: 0 }}>
                <div style={{ fontSize: 14, fontWeight: 700, color: "var(--ink)" }}>{f.title}</div>
                <p className="small" style={{ marginTop: 2 }}>{f.body}</p>
              </div>
            </div>
          ))}
        </div>

        <button onClick={onStart} className="btn btn-primary" style={{ width: "100%", marginTop: 22, display: "flex", alignItems: "center", justifyContent: "center", gap: 8 }}>
          Get Started <Icon name="chevron" size={19} />
        </button>
        <button onClick={onStart} style={{ display: "block", margin: "0 auto", padding: "14px 10px", border: 0, background: "none", color: "var(--muted)", fontSize: 13, fontWeight: 600, cursor: "pointer" }}>
          Skip intro
        </button>
      </div>
    </div>
  );
}

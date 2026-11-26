import { Place, formatKes, categoryLabel, categoryColor } from "@karibu/shared";

const places: Place[] = [
  { id: "1", name: "Kakuma Gardens Hotel", category: "hotel", address: "Kakuma Town", distanceKm: 1.2, rating: 4.6, reviewCount: 128, openNow: true, verified: true },
  { id: "2", name: "Hope Clinic", category: "clinic", address: "Kakuma Mission", distanceKm: 2.4, rating: 4.8, reviewCount: 94, openNow: true, verified: true },
  { id: "3", name: "Kakuma District Hospital", category: "hospital", address: "Kakuma", distanceKm: 3.1, rating: 4.3, reviewCount: 210, openNow: true, verified: true },
  { id: "4", name: "Sunrise Inn", category: "hotel", address: "Kakuma 3", distanceKm: 0.8, rating: 4.2, reviewCount: 56, openNow: false, verified: true },
];

const categoryEmoji: Record<string, string> = { hotel: "🏨", clinic: "🏥", hospital: " " };

export default function Home() {
  return (
    <div className="phone-frame">
      <div style={{ position: "relative", zIndex: 1, padding: "56px 20px 120px" }}>
        {/* Header */}
        <div className="row" style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 16 }}>
          <div>
            <p className="small" style={{ marginBottom: 2 }}>Good morning</p>
            <h1 className="h1">Karibu</h1>
          </div>
          <div style={{ width: 44, height: 44, borderRadius: 16, background: "var(--glass)", border: "1px solid var(--glass-border)", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "var(--shadow-sm)", backdropFilter: "blur(18px)" }}>
            <span style={{ fontSize: 18 }}>🔔</span>
          </div>
        </div>

        {/* Search */}
        <div className="glass" style={{ display: "flex", alignItems: "center", gap: 10, padding: "0 14px", height: 48, marginBottom: 16 }}>
          <span style={{ color: "var(--muted)" }}>🔍</span>
          <input placeholder="Search hotels, clinics, hospitals…" style={{ flex: 1, border: 0, background: "transparent", outline: "none", fontSize: 14, color: "var(--ink)" }} />
        </div>

        {/* Category chips */}
        <div style={{ display: "flex", gap: 8, overflowX: "auto", marginBottom: 20, paddingBottom: 4 }}>
          {["All", "Hotels", "Clinics", "Hospitals", "Emergency"].map((c, i) => (
            <button key={c} className={`chip ${i === 0 ? "active" : ""}`}>{c}</button>
          ))}
        </div>

        {/* Hero */}
        <div className="hero" style={{ marginBottom: 20 }}>
          <p style={{ fontSize: 12, fontWeight: 700, opacity: 0.9, marginBottom: 4, textTransform: "uppercase", letterSpacing: "0.1em" }}>Nearby now</p>
          <h2 className="display" style={{ fontSize: 24, color: "#fff", marginBottom: 6 }}>Find care & stays around Kakuma</h2>
          <p style={{ fontSize: 13, opacity: 0.9 }}>Verified hotels, clinics and hospitals within 5 km.</p>
        </div>

        {/* Section head */}
        <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", marginBottom: 10 }}>
          <h2 className="h2">Nearby places</h2>
          <a href="#" style={{ fontSize: 12.5, fontWeight: 600, color: "#0b5a41", textDecoration: "none" }}>See all</a>
        </div>

        {/* List */}
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {places.map((p) => (
            <a key={p.id} href="#" className="list-item">
              <div className={`thumb thumb-${p.category}`}>{categoryEmoji[p.category]}</div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8 }}>
                  <span style={{ fontWeight: 700, fontSize: 14, color: "var(--ink)" }}>{p.name}</span>
                  <span className={`tag tag-${p.category}`}>{categoryLabel(p.category)}</span>
                </div>
                <p className="small" style={{ marginTop: 2 }}>{p.address} · {p.distanceKm} km</p>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginTop: 6 }}>
                  <span style={{ fontSize: 12, fontWeight: 600 }}>⭐ {p.rating} <span style={{ color: "var(--muted)", fontWeight: 500 }}>({p.reviewCount})</span></span>
                  <span style={{ fontSize: 11.5, fontWeight: 600, color: p.openNow ? "#0b7a52" : "var(--muted)" }}>{p.openNow ? "● Open now" : "Closed"}</span>
                </div>
              </div>
            </a>
          ))}
        </div>

        <p className="small" style={{ textAlign: "center", marginTop: 20 }}>Shared logic · {formatKes(1500)}</p>
      </div>

      {/* Bottom nav */}
      <nav className="bottom-nav">
        <button className="nav-item active">🏠</button>
        <button className="nav-item">🔍</button>
        <button className="nav-fab">＋</button>
        <button className="nav-item">🔖</button>
        <button className="nav-item">👤</button>
      </nav>
    </div>
  );
}

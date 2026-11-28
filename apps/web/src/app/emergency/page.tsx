"use client";
import Link from "next/link";
import { places } from "@/lib/data";
import BottomNav from "@/components/BottomNav";
import Icon from "@/components/Icon";
import DesktopPageLayout from "@/components/DesktopPageLayout";

export default function Emergency() {
  const emerg = places.filter((p) => p.category === "hospital" || p.category === "clinic");
  return (
    <DesktopPageLayout activeHref="">
      <div className="phone-frame">
        <div className="app-page-content" style={{ position: "relative", zIndex: 1, padding: "56px 20px 120px" }}>
        <Link href="/" style={{ display: "inline-flex", alignItems: "center", gap: 6, marginBottom: 12, textDecoration: "none", color: "var(--ink)", fontWeight: 600 }}><Icon name="back" size={18} />Back</Link>
        <h1 className="h1" style={{ color: "var(--danger)" }}>Emergency</h1>
        <p className="small" style={{ marginTop: 4, marginBottom: 16 }}>Call emergency services first.</p>
        <div style={{ display: "flex", gap: 10, marginBottom: 20 }}>
          <a href="tel:999" className="btn btn-primary" style={{ flex: 1, background: "var(--danger)" }}>Call 999</a>
          <a href="tel:112" className="btn btn-primary" style={{ flex: 1, background: "var(--danger)" }}>Call 112</a>
        </div>
        <h2 className="h2" style={{ marginBottom: 8 }}>Nearby facilities</h2>
        <div className="app-page-card-grid" style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {emerg.map((p) => (
            <Link key={p.id} href={`/place/${p.id}`} className="list-item">
              <div className={`thumb thumb-${p.category}`}><Icon name={p.category === "hotel" ? "building" : p.category === "clinic" ? "clinic" : "shield"} size={22} /></div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontWeight: 700, fontSize: 14 }}>{p.name}</div>
                <p className="small" style={{ marginTop: 2 }}>{p.address} · {p.distanceKm} km</p>
              </div>
            </Link>
          ))}
        </div>
        </div>
        <BottomNav />
      </div>
    </DesktopPageLayout>
  );
}
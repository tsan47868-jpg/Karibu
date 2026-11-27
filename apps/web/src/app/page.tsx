"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { places, formatCount, followerCount, loadFollowing, loadStarted, saveStarted } from "@/lib/data";
import GetStarted from "@/components/GetStarted";
import BottomNav from "@/components/BottomNav";
import Icon from "@/components/Icon";

export default function Home() {
  const router = useRouter();
  const [cat, setCat] = useState("All");
  const [started, setStarted] = useState<boolean>(() => loadStarted());
  const [followingIds] = useState<string[]>(() => (typeof window !== "undefined" ? loadFollowing() : []));
  const filtered = cat === "All" ? places : places.filter((p) => p.category === cat.toLowerCase().replace(/s$/, ""));
  const start = () => { saveStarted(); setStarted(true); };
  if (!started) return <GetStarted onStart={start} />;
  return (
    <div className="phone-frame">
      <div style={{ position: "relative", zIndex: 1, padding: "56px 20px 120px" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 16 }}>
          <div>
            <p className="small" style={{ marginBottom: 2 }}>Good morning</p>
            <h1 className="h1">Karibu</h1>
          </div>
          <Link href="/notifications" style={{ width: 44, height: 44, borderRadius: 16, background: "var(--glass)", border: "1px solid var(--glass-border)", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "var(--shadow-sm)", backdropFilter: "blur(18px)", textDecoration: "none", color: "var(--ink-2)" }}>
            <Icon name="bell" size={20} />
          </Link>
        </div>

        <Link href="/search" className="glass" style={{ display: "flex", alignItems: "center", gap: 10, padding: "0 14px", height: 48, marginBottom: 16, textDecoration: "none" }}>
          <span style={{ color: "var(--muted)" }}><Icon name="search" size={18} /></span>
          <span style={{ flex: 1, fontSize: 14, color: "var(--muted)" }}>Search hotels, clinics, hospitals…</span>
        </Link>

        <div style={{ display: "flex", gap: 8, overflowX: "auto", marginBottom: 20, paddingBottom: 4 }}>
          {["All", "Hotels", "Clinics", "Hospitals", "Emergency"].map((c) => (
            <button key={c} className={`chip ${cat === c ? "active" : ""}`} onClick={() => c === "Emergency" ? router.push("/emergency") : setCat(c)}>{c}</button>
          ))}
        </div>

        <div className="hero" style={{ marginBottom: 20 }}>
          <p style={{ fontSize: 12, fontWeight: 700, opacity: 0.9, marginBottom: 4, textTransform: "uppercase", letterSpacing: "0.1em" }}>Nearby now</p>
          <h2 className="display" style={{ fontSize: 24, color: "#fff", marginBottom: 6 }}>Find care & stays around Kakuma</h2>
          <p style={{ fontSize: 13, opacity: 0.9 }}>Verified hotels, clinics and hospitals within 5 km.</p>
        </div>

        <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", marginBottom: 10 }}>
          <h2 className="h2">Nearby places</h2>
          <Link href="/search" style={{ fontSize: 12.5, fontWeight: 600, color: "#0b5a41", textDecoration: "none" }}>See all</Link>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {filtered.map((p) => (
            <Link key={p.id} href={`/place/${p.id}`} className="list-item">
              <div className={`thumb thumb-${p.category}`}><Icon name={p.category === "hotel" ? "building" : p.category === "clinic" ? "clinic" : "shield"} size={22} /></div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8, flexWrap: "wrap" }}>
                  <span style={{ fontWeight: 700, fontSize: 14, color: "var(--ink)" }}>{p.name}</span>
                  <span className={`tag tag-${p.category}`}>{p.category.charAt(0).toUpperCase() + p.category.slice(1)}</span>
                </div>
                <p className="small" style={{ marginTop: 2 }}>{p.address} · {p.distanceKm} km · {formatCount(followerCount(p, followingIds))} followers</p>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginTop: 6 }}>
                  <span style={{ fontSize: 12, fontWeight: 600, display: "inline-flex", alignItems: "center", gap: 4 }}><Icon name="star" size={14} style={{ color: "#f5a524" }} />{p.rating} <span style={{ color: "var(--muted)", fontWeight: 500 }}>({p.reviewCount})</span></span>
                  <span style={{ fontSize: 11.5, fontWeight: 600, color: p.openNow ? "#0b7a52" : "var(--muted)" }}>{p.openNow ? "● Open now" : "Closed"}</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
      <BottomNav />
    </div>
  );
}
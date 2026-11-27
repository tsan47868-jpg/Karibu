"use client";
import { useState } from "react";
import Link from "next/link";
import { places, formatCount, followerCount, loadFollowing } from "@/lib/data";
import BottomNav from "@/components/BottomNav";
import Icon from "@/components/Icon";
import MapboxMap from "@/components/MapboxMap";

export default function Search() {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("All");
  const [followingIds] = useState<string[]>(() => (typeof window !== "undefined" ? loadFollowing() : []));
  const filtered = places.filter((p) => {
    const matchQ = !q || p.name.toLowerCase().includes(q.toLowerCase()) || p.address.toLowerCase().includes(q.toLowerCase());
    const matchC = cat === "All" || p.category === cat.toLowerCase().replace(/s$/, "");
    return matchQ && matchC;
  });
  return (
    <div className="phone-frame">
      <div style={{ position: "relative", zIndex: 1, padding: "56px 20px 120px" }}>
        <h1 className="h1" style={{ marginBottom: 12 }}>Search</h1>
        <div className="glass" style={{ display: "flex", alignItems: "center", gap: 10, padding: "0 14px", height: 48, marginBottom: 12 }}>
          <span style={{ color: "var(--muted)" }}><Icon name="search" size={18} /></span>
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search…" style={{ flex: 1, border: 0, background: "transparent", outline: "none", fontSize: 14 }} />
        </div>
        <div style={{ display: "flex", gap: 8, overflowX: "auto", marginBottom: 12, paddingBottom: 4 }}>
          {["All", "Hotels", "Clinics", "Hospitals"].map((c) => (
            <button key={c} className={`chip ${cat === c ? "active" : ""}`} onClick={() => setCat(c)}>{c}</button>
          ))}
        </div>
        <div style={{ marginBottom: 16 }}>
          <MapboxMap placeIds={filtered.map((p) => p.id)} />
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {filtered.map((p) => (
            <Link key={p.id} href={`/place/${p.id}`} className="list-item">
              <div className={`thumb thumb-${p.category}`}><Icon name={p.category === "hotel" ? "building" : p.category === "clinic" ? "clinic" : "shield"} size={22} /></div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8 }}>
                  <span style={{ fontWeight: 700, fontSize: 14 }}>{p.name}</span>
                  <span className={`tag tag-${p.category}`}>{p.category}</span>
                </div>
                <p className="small" style={{ marginTop: 2 }}>{p.address} · {p.distanceKm} km · {formatCount(followerCount(p, followingIds))} followers</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
      <BottomNav />
    </div>
  );
}
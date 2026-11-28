"use client";
import { useState } from "react";
import Link from "next/link";
import { places, loadSaved, saveSaved, loadFollowing, formatCount, followerCount } from "@/lib/data";
import Icon from "@/components/Icon";
import BottomNav from "@/components/BottomNav";
import DesktopPageLayout from "@/components/DesktopPageLayout";

export default function Saved() {
  const [ids, setIds] = useState<string[]>(() => (typeof window !== "undefined" ? loadSaved() : []));
  const [followingIds] = useState<string[]>(() => (typeof window !== "undefined" ? loadFollowing() : []));
  const saved = places.filter((p) => ids.includes(p.id));
  const remove = (id: string) => {
    const next = ids.filter((x) => x !== id);
    setIds(next); saveSaved(next);
  };
  return (
    <DesktopPageLayout activeHref="/saved">
      <div className="phone-frame">
        <div className="app-page-content" style={{ position: "relative", zIndex: 1, padding: "56px 20px 120px" }}>
        <h1 className="h1" style={{ marginBottom: 12 }}>Saved</h1>
        {saved.length === 0 ? (
          <p className="small" style={{ display: "flex", alignItems: "center", gap: 6 }}>No saved places yet. Tap <Icon name="heart" size={14} /> on a place to save it.</p>
        ) : (
          <div className="app-page-card-grid" style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {saved.map((p) => (
              <div key={p.id} className="list-item" style={{ justifyContent: "space-between" }}>
                <Link href={`/place/${p.id}`} style={{ display: "flex", alignItems: "center", gap: 12, flex: 1, textDecoration: "none", color: "inherit" }}>
                  <div className={`thumb thumb-${p.category}`}><Icon name={p.category === "hotel" ? "building" : p.category === "clinic" ? "clinic" : "shield"} size={22} /></div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontWeight: 700, fontSize: 14 }}>{p.name}</div>
                    <p className="small" style={{ marginTop: 2 }}>{p.address} · {p.distanceKm} km · {formatCount(followerCount(p, followingIds))} followers</p>
                  </div>
                </Link>
                <button onClick={() => remove(p.id)} style={{ background: "none", border: 0, cursor: "pointer", color: "var(--muted)" }}><Icon name="close" size={18} /></button>
              </div>
            ))}
          </div>
        )}
        </div>
        <BottomNav />
      </div>
    </DesktopPageLayout>
  );
}
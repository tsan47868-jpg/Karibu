"use client";
import { useState } from "react";
import { loadBookings, saveBookings } from "@/lib/data";
import type { Booking } from "@karibu/shared";
import { formatKes } from "@karibu/shared";
import BottomNav from "@/components/BottomNav";
import DesktopPageLayout from "@/components/DesktopPageLayout";

export default function Bookings() {
  const [items, setItems] = useState<Booking[]>(() => (typeof window !== "undefined" ? loadBookings() : []));
  const [tab, setTab] = useState("upcoming");
  const cancel = (id: string) => {
    const next = items.map((b) => b.id === id ? { ...b, status: "cancelled" as const } : b);
    setItems(next); saveBookings(next);
  };
  const filtered = items.filter((b) => {
    if (tab === "upcoming") return b.status === "pending" || b.status === "confirmed";
    if (tab === "completed") return b.status === "completed";
    return b.status === "cancelled";
  });
  return (
    <DesktopPageLayout activeHref="/bookings">
      <div className="phone-frame">
        <div className="app-page-content" style={{ position: "relative", zIndex: 1, padding: "56px 20px 120px" }}>
        <h1 className="h1" style={{ marginBottom: 12 }}>My bookings</h1>
        <div style={{ display: "flex", gap: 8, marginBottom: 12 }}>
          {["upcoming", "completed", "cancelled"].map((t) => (
            <button key={t} className={`chip ${tab === t ? "active" : ""}`} onClick={() => setTab(t)}>{t}</button>
          ))}
        </div>
        {filtered.length === 0 ? <p className="small">No bookings here.</p> : (
          <div className="app-page-card-grid" style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {filtered.map((b) => (
              <div key={b.id} className="glass card">
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <div style={{ fontWeight: 700 }}>{b.placeName}</div>
                  <span className="tag">{b.status}</span>
                </div>
                <p className="small" style={{ marginTop: 2 }}>{b.startDate}{b.endDate ? ` → ${b.endDate}` : ""}</p>
                <p className="small" style={{ marginTop: 2 }}>{formatKes(b.amountKes)} · {b.reference}</p>
                {b.status !== "cancelled" && b.status !== "completed" && (
                  <button onClick={() => cancel(b.id)} className="btn btn-ghost" style={{ marginTop: 8, height: 36, fontSize: 12 }}>Cancel</button>
                )}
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
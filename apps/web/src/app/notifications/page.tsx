"use client";
import Link from "next/link";
import BottomNav from "@/components/BottomNav";
import Icon from "@/components/Icon";
import DesktopPageLayout from "@/components/DesktopPageLayout";

const notes = [
  { title: "Booking confirmed", body: "Your appointment at Hope Clinic is confirmed.", time: "2h ago" },
  { title: "Payment received", body: "M-Pesa payment verified.", time: "1d ago" },
  { title: "Reminder", body: "Check-in tomorrow at Kakuma Gardens Hotel.", time: "2d ago" },
];

export default function Notifications() {
  return (
    <DesktopPageLayout activeHref="">
      <div className="phone-frame">
        <div className="app-page-content" style={{ position: "relative", zIndex: 1, padding: "56px 20px 120px" }}>
        <Link href="/" style={{ display: "inline-flex", alignItems: "center", gap: 6, marginBottom: 12, textDecoration: "none", color: "var(--ink)", fontWeight: 600 }}><Icon name="back" size={18} />Back</Link>
        <h1 className="h1" style={{ marginBottom: 12 }}>Notifications</h1>
        <div className="app-page-card-grid" style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {notes.map((n, i) => (
            <div key={i} className="glass card">
              <div style={{ fontWeight: 700 }}>{n.title}</div>
              <p className="small" style={{ marginTop: 2 }}>{n.body}</p>
              <p className="small" style={{ marginTop: 4, color: "var(--muted-2)" }}>{n.time}</p>
            </div>
          ))}
        </div>
        </div>
        <BottomNav />
      </div>
    </DesktopPageLayout>
  );
}
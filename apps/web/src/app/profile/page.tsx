"use client";
import Link from "next/link";
import BottomNav from "@/components/BottomNav";
import DesktopPageLayout from "@/components/DesktopPageLayout";

export default function Profile() {
  return (
    <DesktopPageLayout activeHref="/profile">
      <div className="phone-frame">
        <div className="app-page-content" style={{ position: "relative", zIndex: 1, padding: "56px 20px 120px" }}>
        <h1 className="h1" style={{ marginBottom: 12 }}>Profile</h1>
        <div className="glass card" style={{ marginBottom: 12 }}>
          <div style={{ fontWeight: 700, fontSize: 16 }}>Demo User</div>
          <div className="small">+254 700 000 000</div>
        </div>
        <div className="glass card" style={{ marginBottom: 12 }}>
          <div style={{ fontWeight: 700, marginBottom: 6 }}>Privacy & data</div>
          <p className="small">Your health data is protected. Manage consent and exports here.</p>
        </div>
        <Link href="/bookings" className="btn btn-ghost" style={{ width: "100%", marginBottom: 8 }}>My bookings</Link>
        <Link href="/saved" className="btn btn-ghost" style={{ width: "100%", marginBottom: 8 }}>Saved places</Link>
        <Link href="/following" className="btn btn-ghost" style={{ width: "100%" }}>Following</Link>
        </div>
        <BottomNav />
      </div>
    </DesktopPageLayout>
  );
}
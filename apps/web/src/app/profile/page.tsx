"use client";
import { useState } from "react";
import Link from "next/link";
import BottomNav from "@/components/BottomNav";

export default function Profile() {
  const [role, setRole] = useState("customer");
  return (
    <div className="phone-frame">
      <div style={{ position: "relative", zIndex: 1, padding: "56px 20px 120px" }}>
        <h1 className="h1" style={{ marginBottom: 12 }}>Profile</h1>
        <div className="glass card" style={{ marginBottom: 12 }}>
          <div style={{ fontWeight: 700, fontSize: 16 }}>Demo User</div>
          <div className="small">+254 700 000 000</div>
        </div>
        <div className="glass card" style={{ marginBottom: 12 }}>
          <div style={{ fontWeight: 700, marginBottom: 8 }}>Role</div>
          <div style={{ display: "flex", gap: 8 }}>
            {["customer", "provider", "admin"].map((r) => (
              <button key={r} className={`chip ${role === r ? "active" : ""}`} onClick={() => setRole(r)}>{r}</button>
            ))}
          </div>
        </div>
        <div className="glass card" style={{ marginBottom: 12 }}>
          <div style={{ fontWeight: 700, marginBottom: 6 }}>Privacy & data</div>
          <p className="small">Your health data is protected. Manage consent and exports here.</p>
        </div>
        <Link href="/bookings" className="btn btn-ghost" style={{ width: "100%", marginBottom: 8 }}>My bookings</Link>
        <Link href="/saved" className="btn btn-ghost" style={{ width: "100%" }}>Saved places</Link>
      </div>
      <BottomNav />
    </div>
  );
}
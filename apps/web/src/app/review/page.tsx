"use client";
import { Suspense } from "react";
import { useState } from "react";
import Link from "next/link";
import BottomNav from "@/components/BottomNav";
import Icon from "@/components/Icon";
import DesktopPageLayout from "@/components/DesktopPageLayout";

function ReviewContent() {
  const [stars, setStars] = useState(0);
  const [text, setText] = useState("");
  return (
    <div className="phone-frame">
      <div className="app-page-content" style={{ position: "relative", zIndex: 1, padding: "56px 20px 120px" }}>
        <Link href="/" style={{ display: "inline-flex", alignItems: "center", gap: 6, marginBottom: 12, textDecoration: "none", color: "var(--ink)", fontWeight: 600 }}><Icon name="back" size={18} />Back</Link>
        <h1 className="h1" style={{ marginBottom: 12 }}>Write a review</h1>
        <div style={{ display: "flex", gap: 6, marginBottom: 12 }}>
          {[1,2,3,4,5].map((s) => (
            <button key={s} onClick={() => setStars(s)} style={{ fontSize: 28, background: "none", border: 0, cursor: "pointer", color: s <= stars ? "var(--amber-bright)" : "var(--muted-2)" }}>★</button>
          ))}
        </div>
        <textarea value={text} onChange={(e) => setText(e.target.value)} placeholder="Share your experience…" rows={5} style={{ width: "100%", padding: 10, borderRadius: 14, border: "1px solid var(--glass-border)", background: "var(--glass)" }} />
        <p className="small" style={{ marginTop: 4 }}>{text.length}/500</p>
        <button className="btn btn-primary" style={{ width: "100%", marginTop: 12 }} onClick={() => alert("Review submitted")}>Submit review</button>
      </div>
      <BottomNav />
    </div>
  );
}
export default function Review() {
  return (
    <DesktopPageLayout activeHref="">
      <Suspense fallback={<div className="phone-frame"><div style={{ padding: 40 }}>Loading...</div></div>}>
        <ReviewContent />
      </Suspense>
    </DesktopPageLayout>
  );
}

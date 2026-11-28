"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { formatKes } from "@karibu/shared";
import BottomNav from "@/components/BottomNav";
import DesktopPageLayout from "@/components/DesktopPageLayout";
import CustomerAuthGate from "@/components/CustomerAuthGate";

type Pending = { booking: { id: string; reference: string }; deposit: number };

function PaymentContent() {
  const [status, setStatus] = useState<"pending" | "verified" | "failed">("pending");
  const [pending] = useState<Pending | null>(() => {
    try { return JSON.parse(localStorage.getItem("karibu_pending_payment") || "null"); } catch { return null; }
  });

  useEffect(() => {
    const t = setTimeout(() => setStatus("verified"), 2500);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    if (status === "verified" && pending) {
      try {
        const cur = JSON.parse(localStorage.getItem("karibu_bookings") || "[]");
        const next = cur.map((b: { id: string }) => b.id === pending.booking.id ? { ...b, status: "confirmed" } : b);
        localStorage.setItem("karibu_bookings", JSON.stringify(next));
      } catch {}
      localStorage.removeItem("karibu_pending_payment");
    }
  }, [status, pending]);

  return (
    <DesktopPageLayout activeHref="/bookings">
      <div className="phone-frame">
        <div className="app-page-content app-payment-content" style={{ position: "relative", zIndex: 1, padding: "56px 20px 120px", textAlign: "center" }}>
        <h1 className="h1" style={{ marginBottom: 12 }}>Payment</h1>
        {status === "pending" && (
          <>
            <div style={{ fontSize: 48, marginBottom: 12 }}>⏳</div>
            <p className="small">M-Pesa STK push sent. Enter your PIN to complete.</p>
            {pending && <p className="small" style={{ marginTop: 8 }}>Amount: {formatKes(pending.deposit)}</p>}
          </>
        )}
        {status === "verified" && (
          <>
            <div style={{ fontSize: 48, marginBottom: 12 }}>✅</div>
            <p style={{ fontWeight: 700, fontSize: 18, marginBottom: 8 }}>Payment verified</p>
            {pending && <p className="small">Reference: {pending.booking.reference}</p>}
            <Link href="/bookings" className="btn btn-primary" style={{ marginTop: 16, width: "100%" }}>View my bookings</Link>
          </>
        )}
        </div>
        <BottomNav />
      </div>
    </DesktopPageLayout>
  );
}

export default function Payment() {
  return (
    <CustomerAuthGate>
      <PaymentContent />
    </CustomerAuthGate>
  );
}
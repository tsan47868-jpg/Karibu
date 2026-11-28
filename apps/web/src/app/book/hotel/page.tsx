"use client";
import { Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { useState } from "react";
import { getPlace, getRooms, makeRef } from "@/lib/data";
import { formatKes } from "@karibu/shared";
import BottomNav from "@/components/BottomNav";
import DesktopPageLayout from "@/components/DesktopPageLayout";
import CustomerAuthGate from "@/components/CustomerAuthGate";

function HotelBookingContent() {
  const sp = useSearchParams();
  const router = useRouter();
  const placeId = sp.get("place") || "";
  const roomId = sp.get("room") || "";
  const place = getPlace(placeId);
  const room = getRooms(placeId).find((r) => r.id === roomId);
  const [checkIn, setCheckIn] = useState("2026-12-01");
  const [checkOut, setCheckOut] = useState("2026-12-03");
  const [guests, setGuests] = useState(1);
  const nights = Math.max(1, (new Date(checkOut).getTime() - new Date(checkIn).getTime()) / 86400000);
  const total = (room?.priceKes ?? 0) * nights;
  const deposit = Math.round(total * 0.3);

  const book = () => {
    const ref = makeRef();
    const booking = { id: ref, placeId, placeName: place?.name ?? "", category: "hotel" as const, status: "pending" as const, startDate: checkIn, endDate: checkOut, amountKes: total, reference: ref };
    const cur = JSON.parse(localStorage.getItem("karibu_bookings") || "[]");
    localStorage.setItem("karibu_bookings", JSON.stringify([booking, ...cur]));
    localStorage.setItem("karibu_pending_payment", JSON.stringify({ booking, deposit }));
    router.push("/payment");
  };

  if (!place || !room) return <div className="phone-frame"><div style={{ padding: 40 }}>Missing selection</div><BottomNav /></div>;

  return (
    <div className="phone-frame">
      <div className="app-page-content" style={{ position: "relative", zIndex: 1, padding: "56px 20px 120px" }}>
        <h1 className="h1" style={{ marginBottom: 4 }}>Book hotel</h1>
        <p className="small" style={{ marginBottom: 16 }}>{place.name} · {room.name}</p>
        <div className="app-form-grid">
          <div className="glass card">
            <label className="small">Check-in</label>
            <input type="date" value={checkIn} onChange={(e) => setCheckIn(e.target.value)} style={{ width: "100%", marginTop: 4, padding: 8, borderRadius: 10, border: "1px solid var(--glass-border)" }} />
          </div>
          <div className="glass card">
            <label className="small">Check-out</label>
            <input type="date" value={checkOut} onChange={(e) => setCheckOut(e.target.value)} style={{ width: "100%", marginTop: 4, padding: 8, borderRadius: 10, border: "1px solid var(--glass-border)" }} />
          </div>
          <div className="glass card app-guest-control" style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <span style={{ fontWeight: 600 }}>Guests</span>
            <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
              <button onClick={() => setGuests(Math.max(1, guests - 1))} className="btn btn-ghost" style={{ height: 32, width: 32, padding: 0 }}>−</button>
              <span style={{ fontWeight: 700 }}>{guests}</span>
              <button onClick={() => setGuests(guests + 1)} className="btn btn-ghost" style={{ height: 32, width: 32, padding: 0 }}>+</button>
            </div>
          </div>
          <div className="glass card app-booking-fee">
            <div style={{ display: "flex", justifyContent: "space-between" }}><span>Nights</span><span style={{ fontWeight: 700 }}>{nights}</span></div>
            <div style={{ display: "flex", justifyContent: "space-between" }}><span>Total</span><span style={{ fontWeight: 700 }}>{formatKes(total)}</span></div>
            <div style={{ display: "flex", justifyContent: "space-between" }}><span>Deposit (30%)</span><span style={{ fontWeight: 700 }}>{formatKes(deposit)}</span></div>
          </div>
        </div>
        <button onClick={book} className="btn btn-primary" style={{ width: "100%" }}>Confirm & pay deposit</button>
      </div>
      <BottomNav />
    </div>
  );
}
export default function HotelBooking() {
  return (
    <DesktopPageLayout activeHref="/search">
      <Suspense fallback={<div className="phone-frame"><div style={{ padding: 40 }}>Loading...</div></div>}>
        <CustomerAuthGate>
          <HotelBookingContent />
        </CustomerAuthGate>
      </Suspense>
    </DesktopPageLayout>
  );
}

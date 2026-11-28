"use client";
import { Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { useState } from "react";
import { getPlace, getDoctors, getServices, makeRef } from "@/lib/data";
import { formatKes } from "@karibu/shared";
import BottomNav from "@/components/BottomNav";
import DesktopPageLayout from "@/components/DesktopPageLayout";
import CustomerAuthGate from "@/components/CustomerAuthGate";

function ClinicBookingContent() {
  const sp = useSearchParams();
  const router = useRouter();
  const placeId = sp.get("place") || "";
  const serviceId = sp.get("service") || "";
  const place = getPlace(placeId);
  const service = getServices(placeId).find((s) => s.id === serviceId);
  const doctors = getDoctors(placeId);
  const [doctor, setDoctor] = useState(doctors[0]?.id ?? "");
  const [date, setDate] = useState("2026-12-02");
  const [time, setTime] = useState("10:00");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [pay, setPay] = useState("mpesa");

  const book = () => {
    const ref = makeRef();
    const booking = { id: ref, placeId, placeName: place?.name ?? "", category: "clinic" as const, status: "confirmed" as const, startDate: `${date} ${time}`, amountKes: service?.priceKes ?? 0, reference: ref };
    const cur = JSON.parse(localStorage.getItem("karibu_bookings") || "[]");
    localStorage.setItem("karibu_bookings", JSON.stringify([booking, ...cur]));
    router.push("/bookings");
  };

  if (!place || !service) return <div className="phone-frame"><div style={{ padding: 40 }}>Missing selection</div><BottomNav /></div>;

  return (
    <div className="phone-frame">
      <div className="app-page-content" style={{ position: "relative", zIndex: 1, padding: "56px 20px 120px" }}>
        <h1 className="h1" style={{ marginBottom: 4 }}>Book appointment</h1>
        <p className="small" style={{ marginBottom: 16 }}>{place.name} · {service.name}</p>
        <div className="app-form-grid">
          <div className="glass card">
            <label className="small">Doctor</label>
            <select value={doctor} onChange={(e) => setDoctor(e.target.value)} style={{ width: "100%", marginTop: 4, padding: 8, borderRadius: 10, border: "1px solid var(--glass-border)" }}>
              {doctors.map((d) => <option key={d.id} value={d.id}>{d.name} — {d.specialty}</option>)}
            </select>
          </div>
          <div className="glass card">
            <label className="small">Date</label>
            <input type="date" value={date} onChange={(e) => setDate(e.target.value)} style={{ width: "100%", marginTop: 4, padding: 8, borderRadius: 10, border: "1px solid var(--glass-border)" }} />
          </div>
          <div className="glass card">
            <label className="small">Time</label>
            <input type="time" value={time} onChange={(e) => setTime(e.target.value)} style={{ width: "100%", marginTop: 4, padding: 8, borderRadius: 10, border: "1px solid var(--glass-border)" }} />
          </div>
          <div className="glass card">
            <label className="small">Patient name</label>
            <input value={name} onChange={(e) => setName(e.target.value)} style={{ width: "100%", marginTop: 4, padding: 8, borderRadius: 10, border: "1px solid var(--glass-border)" }} />
          </div>
          <div className="glass card">
            <label className="small">Phone</label>
            <input value={phone} onChange={(e) => setPhone(e.target.value)} style={{ width: "100%", marginTop: 4, padding: 8, borderRadius: 10, border: "1px solid var(--glass-border)" }} />
          </div>
          <div className="glass card">
            <label className="small">Payment</label>
            <div style={{ display: "flex", gap: 8, marginTop: 6 }}>
              {["mpesa", "facility"].map((p) => (
                <button key={p} className={`chip ${pay === p ? "active" : ""}`} onClick={() => setPay(p)}>{p === "mpesa" ? "M-Pesa" : "Pay at facility"}</button>
              ))}
            </div>
          </div>
        </div>
        <div className="glass card app-booking-fee" style={{ marginBottom: 16, display: "flex", justifyContent: "space-between" }}>
          <span>Fee</span><span style={{ fontWeight: 700 }}>{formatKes(service.priceKes)}</span>
        </div>
        <button onClick={book} disabled={!name || !phone} className="btn btn-primary" style={{ width: "100%" }}>Confirm appointment</button>
      </div>
      <BottomNav />
    </div>
  );
}
export default function ClinicBooking() {
  return (
    <DesktopPageLayout activeHref="/search">
      <Suspense fallback={<div className="phone-frame"><div style={{ padding: 40 }}>Loading...</div></div>}>
        <CustomerAuthGate>
          <ClinicBookingContent />
        </CustomerAuthGate>
      </Suspense>
    </DesktopPageLayout>
  );
}

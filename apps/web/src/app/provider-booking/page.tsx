"use client";

import { Suspense, useMemo, useState, type FormEvent } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import BottomNav from "@/components/BottomNav";
import DesktopPageLayout from "@/components/DesktopPageLayout";
import Icon from "@/components/Icon";
import CustomerAuthGate from "@/components/CustomerAuthGate";
import {
  getPublicProvider,
  isCatalogItemExpired,
} from "@/lib/providerAccounts";
import { createProviderRequest } from "@/lib/providerRequests";
import useLocalStorageRevision from "@/lib/useLocalStorageRevision";

function todayString() {
  return new Date().toISOString().slice(0, 10);
}

function ProviderBookingContent() {
  const searchParams = useSearchParams();
  const providerId = searchParams.get("provider") ?? "";
  const itemId = searchParams.get("item") ?? "";
  const providerRevision = useLocalStorageRevision("karibu:providers-updated");
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [startDate, setStartDate] = useState(todayString());
  const [endDate, setEndDate] = useState("");
  const [time, setTime] = useState("10:00");
  const [doctorId, setDoctorId] = useState("");
  const [guests, setGuests] = useState(1);
  const [note, setNote] = useState("");

  const { profile, item, isLoading, loadError } = useMemo(() => {
    if (providerRevision < 0 || typeof window === "undefined") {
      return {
        profile: null,
        item: null,
        isLoading: true,
        loadError: "",
      };
    }
    try {
      const current = providerId ? getPublicProvider(providerId) : null;
      const selectedItem =
        current?.catalog.find(
          (catalogItem) =>
            catalogItem.id === itemId &&
            catalogItem.available &&
            !isCatalogItemExpired(catalogItem),
        ) ?? null;
      return {
        profile: current,
        item: selectedItem,
        isLoading: false,
        loadError: "",
      };
    } catch (loadError) {
      return {
        profile: null,
        item: null,
        isLoading: false,
        loadError:
          loadError instanceof Error
            ? loadError.message
            : "Could not load this booking request.",
      };
    }
  }, [providerId, itemId, providerRevision]);

  const requestType = useMemo(() => {
    if (!profile || !item) return "inquiry";
    if (profile.providerType === "hotel" && item.kind === "product") {
      return "stay";
    }
    if (profile.providerType !== "hotel" && item.kind !== "offer") {
      return "appointment";
    }
    return "inquiry";
  }, [item, profile]);

  const selectedDoctor =
    profile?.doctors.find((doctor) => doctor.id === doctorId) ??
    profile?.doctors[0];
  const nights =
    endDate && startDate
      ? Math.max(
          0,
          Math.ceil(
            (new Date(`${endDate}T00:00:00`).getTime() -
              new Date(`${startDate}T00:00:00`).getTime()) /
              86400000,
          ),
        )
      : 0;
  const amountKes =
    requestType === "stay"
      ? (item?.priceKes ?? 0) * (nights || 1)
      : item?.priceKes ?? 0;

  const submitRequest = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!profile || !item) return;
    setError("");
    if (startDate < todayString()) {
      setError("Choose today or a future date.");
      return;
    }
    if (requestType === "stay" && (!endDate || endDate <= startDate)) {
      setError("Check-out must be after check-in.");
      return;
    }
    try {
      const id =
        typeof crypto.randomUUID === "function"
          ? crypto.randomUUID()
          : `req-${Date.now()}-${Math.random().toString(36).slice(2)}`;
      createProviderRequest({
        id,
        providerId: profile.id,
        providerName: profile.details.facilityName,
        providerType: profile.providerType,
        listingId: item.id,
        listingName: item.name,
        requestType,
        customerName: customerName.trim(),
        customerPhone: customerPhone.trim(),
        startDate: requestType === "inquiry" ? "" : startDate,
        endDate: requestType === "stay" ? endDate : "",
        guests: requestType === "stay" ? guests : 1,
        time: requestType === "appointment" ? time : "",
        doctorName: selectedDoctor?.name ?? "",
        note: note.trim(),
        amountKes,
        status: "pending",
        createdAt: new Date().toISOString(),
      });
      setSubmitted(true);
    } catch (saveError) {
      setError(
        saveError instanceof Error
          ? saveError.message
          : "Could not save your request. Please try again.",
      );
    }
  };

  if (isLoading) {
    return <div className="phone-frame"><p className="provider-dashboard-loading">Loading request form…</p></div>;
  }
  if (!profile || !item) {
    return (
      <div className="phone-frame">
        <div className="provider-public-empty">
          <strong>Listing unavailable</strong>
          <p>{loadError || error || "This listing may have been paused or expired."}</p>
          <Link className="btn btn-primary" href="/search">Back to search</Link>
        </div>
        <BottomNav />
      </div>
    );
  }

  if (submitted) {
    return (
      <div className="phone-frame">
        <div className="provider-booking-success">
          <span><Icon name="check" size={26} /></span>
          <h1>Request sent</h1>
          <p>
            Your request for <strong>{item.name}</strong> at{" "}
            <strong>{profile.details.facilityName}</strong> is pending. The
            provider can review it in their dashboard on this browser.
          </p>
          <Link
            className="btn btn-primary"
            href={`/provider-place?id=${encodeURIComponent(profile.id)}`}
          >
            Back to provider
          </Link>
        </div>
        <BottomNav />
      </div>
    );
  }

  return (
    <div className="phone-frame">
      <div className="app-page-content provider-booking-page">
        <Link
          href={`/provider-place?id=${encodeURIComponent(profile.id)}`}
          className="provider-public-back"
        >
          <Icon name="back" size={17} /> Back to {profile.details.facilityName}
        </Link>
        <span className="home-eyebrow">
          {requestType === "stay"
            ? "ROOM REQUEST"
            : requestType === "appointment"
              ? "APPOINTMENT REQUEST"
              : "SERVICE ENQUIRY"}
        </span>
        <h1>{item.name}</h1>
        <p className="small">{profile.details.facilityName}</p>
        {error && <p className="provider-form-error" role="alert">{error}</p>}

        <form className="provider-booking-form" onSubmit={submitRequest}>
          <label>
            <span>Your name</span>
            <input
              value={customerName}
              onChange={(event) => setCustomerName(event.target.value)}
              required
              maxLength={100}
              autoComplete="name"
            />
          </label>
          <label>
            <span>Phone number</span>
            <input
              type="tel"
              value={customerPhone}
              onChange={(event) => setCustomerPhone(event.target.value)}
              required
              maxLength={30}
              autoComplete="tel"
            />
          </label>

          {requestType === "stay" && (
            <>
              <label>
                <span>Check-in</span>
                <input
                  type="date"
                  min={todayString()}
                  value={startDate}
                  onChange={(event) => setStartDate(event.target.value)}
                  required
                />
              </label>
              <label>
                <span>Check-out</span>
                <input
                  type="date"
                  min={startDate || todayString()}
                  value={endDate}
                  onChange={(event) => setEndDate(event.target.value)}
                  required
                />
              </label>
              <label>
                <span>Guests</span>
                <input
                  type="number"
                  min="1"
                  max="20"
                  value={guests}
                  onChange={(event) => setGuests(Number(event.target.value))}
                  required
                />
              </label>
            </>
          )}

          {requestType === "appointment" && (
            <>
              {profile.doctors.length > 0 && (
                <label>
                  <span>Preferred clinician</span>
                  <select
                    value={doctorId || profile.doctors[0].id}
                    onChange={(event) => setDoctorId(event.target.value)}
                  >
                    {profile.doctors.map((doctor) => (
                      <option key={doctor.id} value={doctor.id}>
                        {doctor.name} — {doctor.specialty}
                      </option>
                    ))}
                  </select>
                </label>
              )}
              <label>
                <span>Appointment date</span>
                <input
                  type="date"
                  min={todayString()}
                  value={startDate}
                  onChange={(event) => setStartDate(event.target.value)}
                  required
                />
              </label>
              <label>
                <span>Preferred time</span>
                <input
                  type="time"
                  value={time}
                  onChange={(event) => setTime(event.target.value)}
                  required
                />
              </label>
            </>
          )}

          <label className="provider-booking-note">
            <span>Message for the provider (optional)</span>
            <textarea
              value={note}
              onChange={(event) => setNote(event.target.value)}
              maxLength={500}
              rows={4}
            />
          </label>

          <div className="provider-booking-estimate">
            <span>
              {requestType === "stay" && nights > 0
                ? `${nights} night${nights === 1 ? "" : "s"} · estimate`
                : requestType === "stay"
                  ? "Listed price per night"
                : requestType === "appointment"
                  ? "Listed fee"
                  : "Listed price"}
            </span>
            <strong>KES {amountKes}</strong>
          </div>
          <button className="btn btn-primary" type="submit">
            Send request
          </button>
          <p className="provider-booking-disclaimer">
            This is a prototype request only. No payment is taken and the
            provider must confirm it.
          </p>
        </form>
      </div>
      <BottomNav />
    </div>
  );
}

export default function ProviderBookingPage() {
  return (
    <DesktopPageLayout activeHref="/search">
      <Suspense fallback={<div className="phone-frame"><p className="provider-dashboard-loading">Loading request form…</p></div>}>
        <CustomerAuthGate>
          <ProviderBookingContent />
        </CustomerAuthGate>
      </Suspense>
    </DesktopPageLayout>
  );
}

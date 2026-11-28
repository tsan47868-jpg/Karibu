"use client";
import { Suspense, useMemo, useState, type FormEvent } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import BottomNav from "@/components/BottomNav";
import CustomerAuthGate from "@/components/CustomerAuthGate";
import Icon from "@/components/Icon";
import DesktopPageLayout from "@/components/DesktopPageLayout";
import { getPublicProvider } from "@/lib/providerAccounts";
import { createProviderReview } from "@/lib/providerReviews";
import useLocalStorageRevision from "@/lib/useLocalStorageRevision";
import { getPlace } from "@/lib/data";

function ReviewContent() {
  const searchParams = useSearchParams();
  const providerId = searchParams.get("provider") ?? "";
  const placeId = searchParams.get("place") ?? "";
  const targetId = providerId || placeId;
  const providerRevision = useLocalStorageRevision("karibu:providers-updated");
  const [stars, setStars] = useState(0);
  const [text, setText] = useState("");
  const [customerName, setCustomerName] = useState("");
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const { targetName, providerError } = useMemo(() => {
    if (providerId && (providerRevision < 0 || typeof window === "undefined")) {
      return { targetName: "", providerError: "" };
    }
    if (!providerId && placeId) {
      return {
        targetName: getPlace(placeId)?.name ?? "",
        providerError: "",
      };
    }
    try {
      return {
        targetName: providerId
          ? getPublicProvider(providerId)?.details.facilityName ?? ""
          : "",
        providerError: "",
      };
    } catch (loadError) {
      return {
        targetName: "",
        providerError:
          loadError instanceof Error
            ? loadError.message
            : "Could not load the provider profile.",
      };
    }
  }, [placeId, providerId, providerRevision]);

  const submitReview = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");
    if (!targetId || !targetName) {
      setError("This review link is not available.");
      return;
    }
    if (stars < 1 || stars > 5) {
      setError("Choose a rating from 1 to 5 stars.");
      return;
    }
    try {
      const id =
        typeof crypto.randomUUID === "function"
          ? crypto.randomUUID()
          : `review-${Date.now()}-${Math.random().toString(36).slice(2)}`;
      createProviderReview({
        id,
        providerId: targetId,
        customerName: customerName.trim(),
        rating: stars,
        text: text.trim(),
        createdAt: new Date().toISOString(),
        response: "",
      });
      setSubmitted(true);
    } catch (submitError) {
      setError(
        submitError instanceof Error
          ? submitError.message
          : "Could not submit your review.",
      );
    }
  };

  return (
    <div className="phone-frame">
      <div className="app-page-content" style={{ position: "relative", zIndex: 1, padding: "56px 20px 120px" }}>
        <Link
          href={
            providerId
              ? `/provider-place?id=${encodeURIComponent(providerId)}`
              : placeId
                ? `/place/${encodeURIComponent(placeId)}`
                : "/"
          }
          style={{ display: "inline-flex", alignItems: "center", gap: 6, marginBottom: 12, textDecoration: "none", color: "var(--ink)", fontWeight: 600 }}
        >
          <Icon name="back" size={18} /> Back
        </Link>
        {submitted ? (
          <div className="provider-review-thanks">
            <Icon name="check" size={24} />
            <h1>Thank you for your review</h1>
            <p>Your feedback has been shared with {targetName}.</p>
            <Link
              className="btn btn-primary"
              href={
                providerId
                  ? `/provider-place?id=${encodeURIComponent(providerId)}`
                  : `/place/${encodeURIComponent(placeId)}`
              }
            >
              Back to place
            </Link>
          </div>
        ) : (
          <form className="provider-review-form" onSubmit={submitReview}>
            <h1 className="h1">Write a review</h1>
            <p className="small">{targetName || "Place review"}</p>
            <div className="provider-review-stars" role="radiogroup" aria-label="Rating">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  role="radio"
                  aria-checked={stars === star}
                  aria-label={`${star} star${star === 1 ? "" : "s"}`}
                  onClick={() => setStars(star)}
                  className={star <= stars ? "selected" : ""}
                >
                  ★
                </button>
              ))}
            </div>
            <label className="provider-field">
              <span>Your name</span>
              <input
                value={customerName}
                onChange={(event) => setCustomerName(event.target.value)}
                required
                maxLength={100}
              />
            </label>
            <label className="provider-field">
              <span>Share your experience</span>
              <textarea
                value={text}
                onChange={(event) => setText(event.target.value)}
                rows={5}
                maxLength={500}
              />
            </label>
            <p className="small">{text.length}/500</p>
            {(error || providerError) && (
              <p className="provider-form-error" role="alert">
                {error || providerError}
              </p>
            )}
            <p className="provider-booking-disclaimer">
              Reviews are saved in this browser prototype and are not identity verified.
            </p>
            <button className="btn btn-primary" type="submit">Submit review</button>
          </form>
        )}
      </div>
      <BottomNav />
    </div>
  );
}
export default function Review() {
  return (
    <DesktopPageLayout activeHref="">
      <Suspense fallback={<div className="phone-frame"><div style={{ padding: 40 }}>Loading...</div></div>}>
        <CustomerAuthGate>
          <ReviewContent />
        </CustomerAuthGate>
      </Suspense>
    </DesktopPageLayout>
  );
}

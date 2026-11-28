"use client";

import { Suspense, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import BottomNav from "@/components/BottomNav";
import DesktopPageLayout from "@/components/DesktopPageLayout";
import Icon from "@/components/Icon";
import MapboxMap from "@/components/MapboxMap";
import {
  getPublicProvider,
  isCatalogItemExpired,
  type CatalogKind,
} from "@/lib/providerAccounts";
import {
  loadProviderReviews,
  type ProviderReview,
} from "@/lib/providerReviews";
import useLocalStorageRevision from "@/lib/useLocalStorageRevision";
import { formatCount, followerCount, saveFollowing, type Place } from "@/lib/data";
import useFollowing from "@/lib/useFollowing";

const kindHeadings: Record<CatalogKind, string> = {
  menu: "Menu",
  product: "Rooms and products",
  service: "Services",
  offer: "Offers",
};

function ProviderPlaceContent() {
  const searchParams = useSearchParams();
  const providerId = searchParams.get("id") ?? "";
  const followingIds = useFollowing();
  const [followError, setFollowError] = useState("");
  const providerRevision = useLocalStorageRevision("karibu:providers-updated");
  const reviewRevision = useLocalStorageRevision("karibu:provider-reviews-updated");
  const { profile, isLoading, error } = useMemo(() => {
    if (providerRevision < 0 || typeof window === "undefined") {
      return { profile: null, isLoading: true, error: "" };
    }
    try {
      return {
        profile: providerId ? getPublicProvider(providerId) : null,
        isLoading: false,
        error: "",
      };
    } catch (loadError) {
      return {
        profile: null,
        isLoading: false,
        error:
          loadError instanceof Error
            ? loadError.message
            : "Could not load this provider profile.",
      };
    }
  }, [providerId, providerRevision]);
  const { reviews, reviewError } = useMemo(() => {
    if (reviewRevision < 0 || typeof window === "undefined") {
      return { reviews: [] as ProviderReview[], reviewError: "" };
    }
    try {
      return {
        reviews: providerId
          ? loadProviderReviews().filter(
            (review) => review.providerId === providerId,
          )
          : [],
        reviewError: "",
      };
    } catch (loadError) {
      return {
        reviews: [] as ProviderReview[],
        reviewError:
          loadError instanceof Error
            ? loadError.message
            : "Could not load customer reviews.",
      };
    }
  }, [providerId, reviewRevision]);

  const mapLocations = useMemo(
    () =>
      profile?.coordinates
        ? [{
            id: `provider-${profile.id}`,
            latitude: profile.coordinates.latitude,
            longitude: profile.coordinates.longitude,
          }]
        : [],
    [profile],
  );

  if (isLoading) {
    return <div className="phone-frame"><p className="provider-dashboard-loading">Loading provider profile…</p></div>;
  }
  if (error || !profile) {
    return (
      <div className="phone-frame">
        <div className="provider-public-empty">
          <strong>{error ? "Provider profile could not load" : "Provider not found"}</strong>
          <p>{error || "This local prototype profile may be on another browser."}</p>
          <Link className="btn btn-primary" href="/search">Back to search</Link>
        </div>
        <BottomNav />
      </div>
    );
  }

  const catalog = profile.catalog.filter(
    (item) => item.available && !isCatalogItemExpired(item),
  );
  const location = [profile.details.address, profile.details.town]
    .filter(Boolean)
    .join(", ");
  const kinds: CatalogKind[] =
    profile.providerType === "hotel"
      ? ["menu", "product", "service", "offer"]
      : ["product", "service", "offer"];
  const averageRating =
    reviews.length > 0
      ? reviews.reduce((sum, review) => sum + review.rating, 0) / reviews.length
      : null;
  const providerPlaceId = `provider-${profile.id}`;
  const providerPlace: Place = {
    id: providerPlaceId,
    name: profile.details.facilityName,
    category: profile.providerType,
    address: location,
    distanceKm: 0,
    rating: averageRating ?? 0,
    reviewCount: reviews.length,
    openNow: true,
    verified: false,
    followers: 0,
  };
  const isFollowing = followingIds.includes(providerPlaceId);
  const followers = formatCount(followerCount(providerPlace, followingIds));

  const toggleFollow = () => {
    const next = isFollowing
      ? followingIds.filter((id) => id !== providerPlaceId)
      : [...followingIds, providerPlaceId];
    setFollowError("");
    try {
      saveFollowing(next);
    } catch (error) {
      setFollowError(
        error instanceof Error ? error.message : "Could not update your following list.",
      );
    }
  };

  return (
    <div className="phone-frame">
      <div className="app-page-content provider-public-page">
        <Link href="/search" className="provider-public-back">
          <Icon name="back" size={17} /> Back to search
        </Link>
        <header className="provider-public-header">
          <div className="provider-public-brand">
            {profile.logoDataUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={profile.logoDataUrl} alt={`${profile.details.facilityName} logo`} />
            ) : (
              <Icon
                name={
                  profile.providerType === "hotel"
                    ? "building"
                    : profile.providerType === "clinic"
                      ? "clinic"
                      : "hospital"
                }
                size={36}
              />
            )}
          </div>
          <span className={`tag tag-${profile.providerType}`}>
            {profile.providerType}
          </span>
          <h1>{profile.details.facilityName}</h1>
          <p>{location || "Kakuma, Kenya"}</p>
          <p className="provider-public-followers">
            <Icon name="bell" size={14} /> {followers} followers
          </p>
          {averageRating !== null && (
            <p className="provider-public-rating">
              <Icon name="star" size={15} /> {averageRating.toFixed(1)} from{" "}
              {reviews.length} review{reviews.length === 1 ? "" : "s"}
            </p>
          )}
          {profile.details.openingHours && (
            <p className="provider-public-hours">
              <Icon name="calendar" size={14} /> {profile.details.openingHours}
            </p>
          )}
          <div className="provider-public-actions">
            <a className="btn btn-ghost provider-public-call" href={`tel:${profile.phone}`}>
              <Icon name="phone" size={16} /> Call {profile.phone}
            </a>
            <button
              type="button"
              className="btn btn-ghost provider-public-follow"
              onClick={toggleFollow}
              aria-pressed={isFollowing}
            >
              <Icon name="bell" size={16} />
              {isFollowing ? "Following" : "Follow"} · {followers}
            </button>
          </div>
        </header>
        {followError && (
          <p className="provider-form-error" role="alert">{followError}</p>
        )}

        <div className="provider-public-notice">
          Prototype profile and listings: visible only to visitors using this browser.
        </div>

        <section className="provider-public-profile glass card">
          <h2>About this {profile.providerType}</h2>
          <div className="provider-public-details">
            {profile.providerType === "hotel" ? (
              <>
                {profile.details.roomRate && <span>From KES {profile.details.roomRate} / night</span>}
                {profile.details.checkIn && <span>Check-in {profile.details.checkIn}</span>}
                {profile.details.checkOut && <span>Check-out {profile.details.checkOut}</span>}
              </>
            ) : (
              <>
                {profile.details.consultationFee && (
                  <span>Consultation from KES {profile.details.consultationFee}</span>
                )}
                {profile.providerType === "hospital" && profile.details.bedCapacity && (
                  <span>{profile.details.bedCapacity} inpatient beds</span>
                )}
              </>
            )}
          </div>
          {profile.details.services.length > 0 && (
            <div className="provider-public-chips">
              {profile.details.services.map((service) => (
                <span key={service}>{service}</span>
              ))}
            </div>
          )}
        </section>

        {profile.staff.length > 0 && (
          <section className="provider-public-section">
            <h2>Assistants and staff</h2>
            <div className="provider-public-staff">
              {profile.staff.map((staffMember) => (
                <article className="provider-public-staff-member glass card" key={staffMember.id}>
                  <span><Icon name="phone" size={17} /></span>
                  <div>
                    <strong>{staffMember.name}</strong>
                    <small>{staffMember.role}</small>
                    <a href={`tel:${staffMember.phone}`}>
                      <Icon name="phone" size={13} /> Call {staffMember.phone}
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}

        {profile.providerType !== "hotel" && profile.doctors.length > 0 && (
          <section className="provider-public-section">
            <h2>Doctors and clinicians</h2>
            <div className="provider-public-doctors">
              {profile.doctors.map((doctor) => (
                <article className="glass card" key={doctor.id}>
                  <strong>{doctor.name}</strong>
                  <span>{doctor.specialty}</span>
                </article>
              ))}
            </div>
          </section>
        )}

        {kinds.map((kind) => {
          const items = catalog.filter((item) => item.kind === kind);
          if (!items.length) return null;
          return (
            <section className="provider-public-section" key={kind}>
              <h2>
                {profile.providerType === "hotel" && kind === "product"
                  ? "Rooms"
                  : kindHeadings[kind]}
              </h2>
              <div className="provider-public-items">
                {items.map((item) => (
                  <article className="provider-public-item glass card" key={item.id}>
                    {item.imageDataUrl && (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={item.imageDataUrl} alt="" />
                    )}
                    {!item.imageDataUrl && (
                      <span className="provider-public-item-placeholder">
                        <Icon
                          name={profile.providerType === "hotel" && kind === "product" ? "building" : "check"}
                          size={20}
                        />
                      </span>
                    )}
                    <div className="provider-public-item-copy">
                      {item.section && <small>{item.section}</small>}
                      <strong>{item.name}</strong>
                      {kind === "product" && item.roomType && (
                        <small className="provider-public-item-room-details">
                          {item.roomType} room
                        </small>
                      )}
                      {kind === "product" && item.guestCapacity && (
                        <small className="provider-public-item-room-details">
                          Sleeps {item.guestCapacity}
                        </small>
                      )}
                      {item.description && <p>{item.description}</p>}
                      {kind === "product" && item.amenities && item.amenities.length > 0 && (
                        <div className="provider-public-item-amenities">
                          {item.amenities.map((amenity) => (
                            <span key={amenity}>{amenity}</span>
                          ))}
                        </div>
                      )}
                    </div>
                    <div className="provider-public-item-price">
                      {item.originalPriceKes !== null && (
                        <del>KES {item.originalPriceKes}</del>
                      )}
                      <strong>
                        {item.priceKes === 0
                          ? "Free"
                          : `KES ${item.priceKes}${profile.providerType === "hotel" && kind === "product" ? " / night" : ""}`}
                      </strong>
                      {kind !== "menu" && (
                        <Link
                          href={`/provider-booking?provider=${encodeURIComponent(profile.id)}&item=${encodeURIComponent(item.id)}`}
                          className="btn btn-primary"
                        >
                          {profile.providerType === "hotel" && kind === "product"
                            ? "Request stay"
                            : profile.providerType === "hotel"
                              ? "Enquire"
                              : "Request appointment"}
                        </Link>
                      )}
                    </div>
                  </article>
                ))}
              </div>
            </section>
          );
        })}

        <section className="provider-public-section provider-public-reviews">
          <div className="provider-public-section-heading">
            <h2>Customer reviews</h2>
            <Link
              className="btn btn-ghost"
              href={`/review?provider=${encodeURIComponent(profile.id)}`}
            >
              Write a review
            </Link>
          </div>
          {reviewError && (
            <p className="provider-form-error" role="alert">{reviewError}</p>
          )}
          {reviews.length ? (
            <div className="provider-public-review-list">
              {reviews.map((review) => (
                <article className="glass card" key={review.id}>
                  <div className="provider-public-review-meta">
                    <strong>{review.customerName}</strong>
                    <span><Icon name="star" size={13} /> {review.rating}/5</span>
                  </div>
                  {review.text && <p>{review.text}</p>}
                  {review.response && (
                    <blockquote>
                      <strong>Provider response</strong>
                      <p>{review.response}</p>
                    </blockquote>
                  )}
                </article>
              ))}
            </div>
          ) : (
            <p className="provider-public-review-empty">No reviews yet.</p>
          )}
        </section>

        {profile.coordinates && (
          <section className="provider-public-section">
            <h2>Location</h2>
            <MapboxMap
              singleId={`provider-${profile.id}`}
              locationOverrides={mapLocations}
              height={240}
            />
            <p className="provider-public-coordinate-note">
              {profile.coordinates.latitude.toFixed(5)}, {profile.coordinates.longitude.toFixed(5)}
            </p>
          </section>
        )}
      </div>
      <BottomNav />
    </div>
  );
}

export default function ProviderPlacePage() {
  return (
    <DesktopPageLayout activeHref="/search">
      <Suspense fallback={<div className="phone-frame"><p className="provider-dashboard-loading">Loading provider profile…</p></div>}>
        <ProviderPlaceContent />
      </Suspense>
    </DesktopPageLayout>
  );
}

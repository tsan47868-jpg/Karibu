"use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import {
  categoryLabel,
  places,
  formatCount,
  followerCount,
  type Place,
} from "@/lib/data";
import {
  getPublicProviders,
  type ProviderProfile,
} from "@/lib/providerAccounts";
import useLocalStorageRevision from "@/lib/useLocalStorageRevision";
import BottomNav from "@/components/BottomNav";
import DesktopSidebar from "@/components/DesktopSidebar";
import Icon from "@/components/Icon";
import MapboxMap from "@/components/MapboxMap";
import useFollowing from "@/lib/useFollowing";

export default function Search() {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("All");
  const providerRevision = useLocalStorageRevision("karibu:providers-updated");
  const followingIds = useFollowing();
  const { providerProfiles, providerError } = useMemo(() => {
    if (providerRevision < 0 || typeof window === "undefined") {
      return { providerProfiles: [] as ProviderProfile[], providerError: "" };
    }
    try {
      return { providerProfiles: getPublicProviders(), providerError: "" };
    } catch (error) {
      return {
        providerProfiles: [] as ProviderProfile[],
        providerError:
          error instanceof Error
            ? error.message
            : "Could not load local provider listings.",
      };
    }
  }, [providerRevision]);
  const providerPlaces = useMemo<Place[]>(
    () =>
      providerProfiles.map((profile) => ({
        id: `provider-${profile.id}`,
        name: profile.details.facilityName,
        category: profile.providerType,
        address: [profile.details.address, profile.details.town]
          .filter(Boolean)
          .join(", "),
        distanceKm: 0,
        rating: 0,
        reviewCount: 0,
        openNow: true,
        verified: false,
        followers: 0,
      })),
    [providerProfiles],
  );
  const allPlaces = useMemo(
    () => [...places, ...providerPlaces],
    [providerPlaces],
  );
  const providerByPlaceId = useMemo(
    () =>
      new Map(
        providerProfiles.map((profile) => [
          `provider-${profile.id}`,
          profile,
        ]),
      ),
    [providerProfiles],
  );
  const filtered = useMemo(
    () =>
      allPlaces.filter((place) => {
        const query = q.trim().toLowerCase();
        const matchesQuery =
          !query ||
          place.name.toLowerCase().includes(query) ||
          place.address.toLowerCase().includes(query);
        const matchesCategory =
          cat === "All" ||
          place.category === cat.toLowerCase().replace(/s$/, "");
        return matchesQuery && matchesCategory;
      }),
    [allPlaces, cat, q],
  );
  const placeIds = useMemo(() => filtered.map((place) => place.id), [filtered]);
  const locationOverrides = useMemo(
    () =>
      providerProfiles.flatMap((profile) =>
        profile.coordinates
          ? [{
              id: `provider-${profile.id}`,
              latitude: profile.coordinates.latitude,
              longitude: profile.coordinates.longitude,
            }]
          : [],
      ),
    [providerProfiles],
  );

  return (
    <div className="search-dashboard">
      <DesktopSidebar activeHref="/search" />
      <main className="search-main">
        <header className="home-topbar search-topbar">
          <div className="home-page-title">
            <span className="home-eyebrow">DISCOVER KAKUMA</span>
            <h1>Search places</h1>
          </div>
          <Link
            href="/notifications"
            className="home-notifications"
            aria-label="Notifications"
          >
            <Icon name="bell" size={19} />
            <span />
          </Link>
        </header>

        <section className="search-controls" aria-label="Search filters">
          {providerError && (
            <p className="provider-form-error" role="alert">{providerError}</p>
          )}
          <label className="search-input">
            <Icon name="search" size={19} />
            <input
              value={q}
              onChange={(event) => setQ(event.target.value)}
              placeholder="Search hotels, clinics, hospitals"
              aria-label="Search by name or location"
            />
            {q && (
              <button
                type="button"
                onClick={() => setQ("")}
                aria-label="Clear search"
              >
                <Icon name="close" size={16} />
              </button>
            )}
          </label>
          <div className="search-filters" role="group" aria-label="Place type">
            {["All", "Hotels", "Clinics", "Hospitals"].map((item) => (
              <button
                key={item}
                type="button"
                className={`chip ${cat === item ? "active" : ""}`}
                onClick={() => setCat(item)}
                aria-pressed={cat === item}
              >
                {item}
              </button>
            ))}
          </div>
        </section>

        <div className="search-results-layout">
          <section className="search-list-panel" aria-label="Search results">
            <div className="home-section-heading search-section-heading">
              <div>
                <span className="home-eyebrow">NEARBY PROVIDERS</span>
                <h2>{filtered.length} places</h2>
              </div>
              <span className="search-result-note" aria-live="polite">
                {cat === "All" ? "All categories" : cat}
              </span>
            </div>

            {filtered.length > 0 ? (
              <div className="search-result-list">
                {filtered.map((place) => {
                  const provider = providerByPlaceId.get(place.id);
                  return (
                  <Link
                    key={place.id}
                    href={
                      provider
                        ? `/provider-place?id=${encodeURIComponent(provider.id)}`
                        : `/place/${place.id}`
                    }
                    className="search-result-card"
                  >
                    <span className={`search-result-thumb thumb-${place.category}`}>
                      {provider?.logoDataUrl ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={provider.logoDataUrl} alt="" />
                      ) : (
                        <Icon
                          name={
                            place.category === "hotel"
                              ? "building"
                              : place.category === "clinic"
                                ? "clinic"
                                : "shield"
                          }
                          size={22}
                        />
                      )}
                    </span>
                    <span className="search-result-content">
                      <span className="search-result-title">
                        <strong>{place.name}</strong>
                        <span className={`tag tag-${place.category}`}>
                          {categoryLabel(place.category)}
                        </span>
                      </span>
                      <span className="search-result-address">
                        {place.address}
                        {!provider && ` · ${place.distanceKm} km`}
                      </span>
                      <span className="search-result-meta">
                        {provider ? (
                          <>
                            <span className="search-followers">
                              {formatCount(followerCount(place, followingIds))} followers
                            </span>
                            <span className="search-open-status">
                              <i /> Provider listing
                            </span>
                          </>
                        ) : (
                          <>
                            <span className="search-rating">
                              <Icon name="star" size={14} />
                              {place.rating.toFixed(1)}
                              <small>({place.reviewCount})</small>
                            </span>
                            <span className="search-followers">
                              {formatCount(followerCount(place, followingIds))} followers
                            </span>
                            <span
                              className={`search-open-status ${place.openNow ? "" : "closed"}`}
                            >
                              <i />
                              {place.openNow ? "Open now" : "Closed"}
                            </span>
                          </>
                        )}
                      </span>
                    </span>
                    <Icon
                      name="chevron"
                      size={17}
                      className="search-result-chevron"
                    />
                  </Link>
                  );
                })}
              </div>
            ) : (
              <div className="search-empty">
                <span className="search-empty-icon">
                  <Icon name="search" size={23} />
                </span>
                <strong>No places found</strong>
                <span>Try another name or category.</span>
                <button
                  type="button"
                  className="chip"
                  onClick={() => {
                    setQ("");
                    setCat("All");
                  }}
                >
                  Clear filters
                </button>
              </div>
            )}
          </section>

          <aside className="search-map-panel">
            <div className="search-map-heading">
              <span className="home-eyebrow">MAP VIEW</span>
              <strong>Providers near you</strong>
            </div>
            <div className="search-map-canvas">
              <MapboxMap
                placeIds={placeIds}
                locationOverrides={locationOverrides}
                height={560}
              />
            </div>
            <div className="search-map-legend">
              <span><i className="dot" /> Open now</span>
              <span><i className="dot amber" /> Hotels &amp; care</span>
            </div>
          </aside>
        </div>
      </main>
      <BottomNav />
    </div>
  );
}
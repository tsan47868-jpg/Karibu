"use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import {
  categoryLabel,
  places,
  formatCount,
  followerCount,
  loadFollowing,
} from "@/lib/data";
import BottomNav from "@/components/BottomNav";
import DesktopSidebar from "@/components/DesktopSidebar";
import Icon from "@/components/Icon";
import MapboxMap from "@/components/MapboxMap";

export default function Search() {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("All");
  const [followingIds] = useState<string[]>(() => (typeof window !== "undefined" ? loadFollowing() : []));
  const filtered = useMemo(
    () =>
      places.filter((place) => {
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
    [cat, q],
  );
  const placeIds = useMemo(() => filtered.map((place) => place.id), [filtered]);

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
                {filtered.map((place) => (
                  <Link
                    key={place.id}
                    href={`/place/${place.id}`}
                    className="search-result-card"
                  >
                    <span className={`search-result-thumb thumb-${place.category}`}>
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
                    </span>
                    <span className="search-result-content">
                      <span className="search-result-title">
                        <strong>{place.name}</strong>
                        <span className={`tag tag-${place.category}`}>
                          {categoryLabel(place.category)}
                        </span>
                      </span>
                      <span className="search-result-address">
                        {place.address} · {place.distanceKm} km
                      </span>
                      <span className="search-result-meta">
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
                      </span>
                    </span>
                    <Icon
                      name="chevron"
                      size={17}
                      className="search-result-chevron"
                    />
                  </Link>
                ))}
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
              <MapboxMap placeIds={placeIds} height={560} />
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
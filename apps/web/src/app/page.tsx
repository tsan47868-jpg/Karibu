"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { categoryLabel, places, type Category } from "@karibu/shared";
import {
  loadSaved,
  loadStarted,
  saveSaved,
  saveStarted,
} from "@/lib/data";
import GetStarted from "@/components/GetStarted";
import BottomNav from "@/components/BottomNav";
import DesktopSidebar from "@/components/DesktopSidebar";
import Icon from "@/components/Icon";
import { useClerk, useUser } from "@clerk/react";

const categories: {
  label: string;
  value: Category | "All" | "Emergency";
  icon: string;
}[] = [
  { label: "Popular", value: "All", icon: "star" },
  { label: "Hotels", value: "hotel", icon: "hotel" },
  { label: "Clinics", value: "clinic", icon: "clinic" },
  { label: "Hospitals", value: "hospital", icon: "hospital" },
  { label: "Emergency", value: "Emergency", icon: "phone" },
];

export default function Home() {
  const router = useRouter();
  const [category, setCategory] = useState<Category | "All">("All");
  const [started, setStarted] = useState<boolean>(() => loadStarted());
  const [savedIds, setSavedIds] = useState<string[]>(() =>
    typeof window !== "undefined" ? loadSaved() : [],
  );
  const [authError, setAuthError] = useState("");
  const [isSigningOut, setIsSigningOut] = useState(false);
  const { isLoaded: isAuthLoading, isSignedIn, user } = useUser();
  const clerk = useClerk();

  useEffect(() => {
    if (!isAuthLoading && !isSignedIn) router.replace("/sign-in");
  }, [isAuthLoading, isSignedIn, router]);

  const accountName = user
    ? user.fullName?.trim() || user.firstName?.trim() || user.primaryEmailAddress?.emailAddress?.split("@")[0] || "Karibu user"
    : "";

  const logout = async () => {
    setAuthError("");
    setIsSigningOut(true);
    try {
      await clerk.signOut();
      router.replace("/sign-in");
    } catch (logoutError) {
      setAuthError(
        logoutError instanceof Error ? logoutError.message : "Could not log out. Please try again.",
      );
    } finally {
      setIsSigningOut(false);
    }
  };

  const filteredPlaces =
    category === "All"
      ? places
      : places.filter((place) => place.category === category);

  const start = () => {
    saveStarted();
    setStarted(true);
  };

  const toggleSaved = (id: string) => {
    const next = savedIds.includes(id)
      ? savedIds.filter((savedId) => savedId !== id)
      : [...savedIds, id];
    setSavedIds(next);
    saveSaved(next);
  };

  if (!isAuthLoading || !isSignedIn || !user) {
    return (
      <div className="auth-gate" role="status" aria-live="polite">
        <span className="auth-gate-mark">
          <Icon name="shield" size={26} />
        </span>
        <p>Checking your Karibu account...</p>
      </div>
    );
  }

  if (!started) return <GetStarted onStart={start} />;

  return (
    <div className="home-dashboard">
      <DesktopSidebar activeHref="/" />

      <main className="home-main">
        <header className="home-topbar">
          <div className="home-page-title">
            <span className="home-eyebrow">NEARBY · KAKUMA</span>
            <h1>Find care &amp; stays</h1>
          </div>
          <div className="home-top-actions">
            <Link href="/search" className="home-header-search">
              <Icon name="search" size={18} />
              <span>Search providers</span>
              <kbd>/</kbd>
            </Link>
            {user ? (
              <div className="home-account-actions">
                <Link
                  href="/profile"
                  className="home-account-chip"
                  title={user.primaryEmailAddress?.emailAddress || undefined}
                >
                  <span aria-hidden="true">
                    {accountName.slice(0, 1).toUpperCase()}
                  </span>
                  <small>{accountName}</small>
                </Link>
                <button
                  type="button"
                  className="home-auth-link"
                  onClick={logout}
                  disabled={isSigningOut}
                >
                  {isSigningOut ? "Logging out..." : "Log out"}
                </button>
              </div>
            ) : (
              <div className="home-account-actions">
                <Link href="/sign-in" className="home-auth-link">
                  Log in
                </Link>
                <Link href="/sign-up" className="home-auth-link primary">
                  Sign up
                </Link>
              </div>
            )}
            {authError && (
              <span className="home-auth-error" role="alert">
                {authError}
              </span>
            )}
            <Link
              href="/notifications"
              className="home-notifications"
              aria-label="Notifications"
            >
              <Icon name="bell" size={19} />
              <span />
            </Link>
          </div>
        </header>

        <Link
          href="/search"
          className="home-hero"
          aria-label="Browse care and stays near Kakuma"
        >
          <div className="home-hero-copy">
            <span className="home-hero-label">
              <Icon name="verified" size={14} />
              TRUSTED PLACES, CLOSE BY
            </span>
            <h2>Care &amp; stays, closer to home.</h2>
            <p>Find a trusted hotel, clinic, or hospital around Kakuma.</p>
            <span className="home-hero-cta">
              Explore nearby <Icon name="chevron" size={16} />
            </span>
          </div>
          <div className="home-hero-art" aria-hidden="true">
            <span className="home-art-orbit home-art-orbit-one" />
            <span className="home-art-orbit home-art-orbit-two" />
            <span className="home-art-card home-hero-hotel">
              <Icon name="hotel" size={27} />
            </span>
            <span className="home-art-card home-hero-clinic">
              <Icon name="clinic" size={27} />
            </span>
            <span className="home-art-card home-hero-hospital">
              <Icon name="hospital" size={24} />
            </span>
          </div>
        </Link>

        <section className="home-categories" aria-label="Filter by category">
          {categories.map((item) => {
            const active = category === item.value;
            const emergency = item.value === "Emergency";
            return (
              <button
                key={item.value}
                type="button"
                className={`home-category ${active ? "active" : ""} ${emergency ? "emergency" : ""}`}
                onClick={() =>
                  item.value === "Emergency"
                    ? router.push("/emergency")
                    : setCategory(item.value)
                }
                aria-pressed={emergency ? undefined : active}
              >
                <span className="home-category-icon">
                  <Icon name={item.icon} size={21} />
                </span>
                <span>{item.label}</span>
              </button>
            );
          })}
        </section>

        <div className="home-results-layout">
          <section className="home-results">
            <div className="home-section-heading">
              <div>
                <span className="home-eyebrow">HANDPICKED FOR YOU</span>
                <h2>
                  {category === "All"
                    ? "Open near you"
                    : `${category === "hotel" ? "Hotels" : category === "clinic" ? "Clinics" : "Hospitals"} near you`}
                </h2>
              </div>
              <Link href="/search" className="home-view-all">
                View all <Icon name="chevron" size={15} />
              </Link>
            </div>

            <div className="home-provider-grid">
              {filteredPlaces.map((place) => {
                const isSaved = savedIds.includes(place.id);
                return (
                  <article
                    key={place.id}
                    className={`home-provider-card home-provider-${place.category}`}
                  >
                    <Link
                      href={`/place/${place.id}`}
                      className={`home-provider-art home-art-${place.category}`}
                    >
                      <Icon
                        name={
                          place.category === "hotel"
                            ? "hotel"
                            : place.category === "clinic"
                              ? "clinic"
                              : "hospital"
                        }
                        size={39}
                      />
                      <span className="home-provider-tag">
                        {categoryLabel(place.category)}
                      </span>
                    </Link>
                    <button
                      type="button"
                      className={`home-save-button ${isSaved ? "saved" : ""}`}
                      onClick={() => toggleSaved(place.id)}
                      aria-label={`${isSaved ? "Remove" : "Save"} ${place.name}`}
                      aria-pressed={isSaved}
                    >
                      <Icon name="bookmark" size={16} />
                    </button>
                    <Link
                      href={`/place/${place.id}`}
                      className="home-provider-info"
                    >
                      <span className="home-provider-name">{place.name}</span>
                      <span className="home-provider-location">
                        {place.address} <i /> {place.distanceKm} km
                      </span>
                      <span className="home-provider-meta">
                        <span className="home-rating">
                          <Icon name="star" size={14} />
                          {place.rating.toFixed(1)}
                          <small>({place.reviewCount})</small>
                        </span>
                        <span
                          className={`home-open-status ${place.openNow ? "" : "closed"}`}
                        >
                          <i />
                          {place.openNow ? "Open now" : "Closed"}
                        </span>
                      </span>
                      {place.verified && (
                        <span className="home-verified">
                          <Icon name="verified" size={13} />
                          Verified
                        </span>
                      )}
                    </Link>
                  </article>
                );
              })}
            </div>
          </section>

          <aside className="home-trust-column">
            <section className="home-trust-card">
              <span className="home-trust-icon">
                <Icon name="verified" size={22} />
              </span>
              <span className="home-eyebrow">BOOK WITH CONFIDENCE</span>
              <h2>Verified providers only</h2>
              <p>
                Every clinic and hospital is checked before it joins Karibu.
              </p>
              <Link href="/provider-signup">
                List your business <Icon name="chevron" size={15} />
              </Link>
              <Link href="/about">
                How we verify <Icon name="chevron" size={15} />
              </Link>
            </section>
            <Link href="/emergency" className="home-emergency-card">
              <span className="home-emergency-icon">
                <Icon name="phone" size={20} />
              </span>
              <span>
                <strong>Need urgent care?</strong>
                <small>Find emergency help nearby</small>
              </span>
              <Icon name="chevron" size={16} />
            </Link>
            <div className="home-community-card">
              <span className="home-community-avatars" aria-hidden="true">
                <i>K</i>
                <i>+</i>
                <i>3</i>
              </span>
              <strong>{places.length}</strong>
              <span>verified places nearby</span>
            </div>
          </aside>
        </div>
      </main>
      <BottomNav />
    </div>
  );
}

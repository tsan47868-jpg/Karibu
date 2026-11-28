"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState, type FormEvent, type ChangeEvent } from "react";
import Icon from "@/components/Icon";
import {
  getCurrentProvider,
  logoutProvider,
  updateProvider,
  type ProviderProfile,
} from "@/lib/providerAccounts";

const providerLabels = {
  hotel: "Hotel",
  clinic: "Clinic",
  hospital: "Hospital",
};

function readImage(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("Could not read this image file."));
    reader.onload = () => {
      if (typeof reader.result === "string") resolve(reader.result);
      else reject(new Error("Could not read this image file."));
    };
    reader.readAsDataURL(file);
  });
}

export default function ProviderDashboardPage() {
  const router = useRouter();
  const [profile, setProfile] = useState<ProviderProfile | null>(null);
  const [location, setLocation] = useState({ town: "Kakuma", address: "" });
  const [pageError, setPageError] = useState("");
  const [notice, setNotice] = useState("");
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    let active = true;
    const loadProfile = async () => {
      try {
        const current = await Promise.resolve().then(getCurrentProvider);
        if (!active) return;
        if (!current) {
          router.replace("/provider-login");
        } else {
          setProfile(current);
          setLocation({
            town: current.details.town || "Kakuma",
            address: current.details.address,
          });
        }
      } catch (error) {
        if (active) {
          setPageError(
            error instanceof Error
              ? error.message
              : "Could not load your provider profile.",
          );
        }
      } finally {
        if (active) setIsReady(true);
      }
    };
    void loadProfile();
    return () => {
      active = false;
    };
  }, [router]);

  const saveLocation = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!profile) return;
    setPageError("");
    setNotice("");
    try {
      const updated = updateProvider(profile.id, {
        details: {
          ...profile.details,
          town: location.town.trim(),
          address: location.address.trim(),
        },
      });
      setProfile(updated);
      setNotice("Your location has been updated.");
    } catch (error) {
      setPageError(
        error instanceof Error ? error.message : "Could not save your location.",
      );
    }
  };

  const uploadLogo = async (event: ChangeEvent<HTMLInputElement>) => {
    const input = event.currentTarget;
    const file = input.files?.[0];
    if (!profile || !file) return;

    setPageError("");
    setNotice("");
    if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
      setPageError("Choose a JPG, PNG, or WebP image.");
      input.value = "";
      return;
    }
    if (file.size > 1_000_000) {
      setPageError("Choose an image smaller than 1 MB.");
      input.value = "";
      return;
    }

    try {
      const updated = updateProvider(profile.id, {
        logoDataUrl: await readImage(file),
      });
      setProfile(updated);
      setNotice("Your logo has been saved in this browser.");
    } catch (error) {
      setPageError(
        error instanceof Error
          ? error.message
          : "Could not save your logo. Try a smaller image.",
      );
    } finally {
      input.value = "";
    }
  };

  const removeLogo = () => {
    if (!profile) return;
    setPageError("");
    setNotice("");
    try {
      const updated = updateProvider(profile.id, { logoDataUrl: null });
      setProfile(updated);
      setNotice("Your logo has been removed.");
    } catch (error) {
      setPageError(
        error instanceof Error ? error.message : "Could not remove your logo.",
      );
    }
  };

  const logout = () => {
    try {
      logoutProvider();
      router.replace("/provider-login");
    } catch (error) {
      setPageError(
        error instanceof Error ? error.message : "Could not log out.",
      );
    }
  };

  if (!isReady || (!profile && !pageError)) {
    return (
      <main className="provider-dashboard-page">
        <p className="provider-dashboard-loading">Loading your dashboard…</p>
      </main>
    );
  }

  if (!profile) {
    return (
      <main className="provider-dashboard-page">
        <div className="provider-dashboard-error">
          <p className="provider-form-error" role="alert">
            {pageError}
          </p>
          <Link className="provider-primary-button" href="/provider-login">
            Go to provider login
          </Link>
        </div>
      </main>
    );
  }

  return (
    <div className="provider-dashboard-page">
      <header className="provider-dashboard-header">
        <Link href="/" className="provider-dashboard-brand">
          <span><Icon name="building" size={18} /></span>
          Karibu <small>Provider portal</small>
        </Link>
        <div className="provider-dashboard-account">
          <span>{profile.email}</span>
          <button type="button" onClick={logout}>
            Log out
          </button>
        </div>
      </header>

      <main className="provider-dashboard-content">
        <div className="provider-dashboard-title">
          <div>
            <span className="provider-eyebrow">YOUR PROVIDER DASHBOARD</span>
            <h1>{profile.details.facilityName}</h1>
            <p>Manage your business profile and how customers find you.</p>
          </div>
          <span className={`tag tag-${profile.providerType}`}>
            {providerLabels[profile.providerType]}
          </span>
        </div>

        <p className="provider-prototype-warning">
          Prototype only: profile and logo are saved in this browser and are
          not securely shared across devices.
        </p>
        {pageError && (
          <p className="provider-form-error" role="alert">{pageError}</p>
        )}
        {notice && (
          <p className="provider-dashboard-notice" role="status">{notice}</p>
        )}

        <div className="provider-dashboard-grid">
          <section className="provider-dashboard-card provider-logo-card">
            <div className="provider-logo-preview">
              {profile.logoDataUrl ? (
                // Logo files are validated as raster images before being saved.
                // eslint-disable-next-line @next/next/no-img-element
                <img src={profile.logoDataUrl} alt={`${profile.details.facilityName} logo`} />
              ) : (
                <Icon name={profile.providerType} size={38} />
              )}
            </div>
            <div className="provider-logo-copy">
              <span className="provider-eyebrow">BUSINESS BRANDING</span>
              <h2>Business logo</h2>
              <p>Add a logo to help customers recognize your place.</p>
              <div className="provider-logo-actions">
                <label className="provider-secondary-button provider-upload-button">
                  Upload logo
                  <input
                    type="file"
                    accept="image/png,image/jpeg,image/webp"
                    onChange={uploadLogo}
                    aria-label="Upload business logo"
                  />
                </label>
                {profile.logoDataUrl && (
                  <button
                    className="provider-remove-logo"
                    type="button"
                    onClick={removeLogo}
                  >
                    Remove
                  </button>
                )}
              </div>
              <small>JPG, PNG, or WebP · up to 1 MB</small>
            </div>
          </section>

          <section className="provider-dashboard-card provider-location-card">
            <div className="provider-dashboard-card-heading">
              <span className="provider-dashboard-icon">
                <Icon name="location" size={19} />
              </span>
              <div>
                <span className="provider-eyebrow">DEFAULT LOCATION</span>
                <h2>Where customers can find you</h2>
              </div>
            </div>
            <form className="provider-location-form" onSubmit={saveLocation}>
              <label className="provider-field">
                <span>Town / area</span>
                <input
                  value={location.town}
                  onChange={(event) =>
                    setLocation((current) => ({
                      ...current,
                      town: event.target.value,
                    }))
                  }
                  required
                />
              </label>
              <label className="provider-field">
                <span>Street address or landmark</span>
                <input
                  value={location.address}
                  onChange={(event) =>
                    setLocation((current) => ({
                      ...current,
                      address: event.target.value,
                    }))
                  }
                  required
                />
              </label>
              <p className="provider-default-location-note">
                New provider profiles start in Kakuma, Kenya. Change this if
                your business is elsewhere.
              </p>
              <button className="provider-primary-button" type="submit">
                Save location
              </button>
            </form>
          </section>

          <section className="provider-dashboard-card provider-services-card">
            <div className="provider-dashboard-card-heading">
              <span className="provider-dashboard-icon">
                <Icon name="check" size={19} />
              </span>
              <div>
                <span className="provider-eyebrow">WHAT YOU OFFER</span>
                <h2>Services and details</h2>
              </div>
            </div>
            {profile.details.services.length ? (
              <div className="provider-dashboard-chips">
                {profile.details.services.map((service) => (
                  <span key={service}>{service}</span>
                ))}
              </div>
            ) : (
              <p className="provider-dashboard-muted">
                No services selected yet.
              </p>
            )}
            <dl className="provider-dashboard-details">
              <div>
                <dt>Licence number</dt>
                <dd>{profile.details.licenseNumber}</dd>
              </div>
              {profile.providerType === "hotel" ? (
                <>
                  <div>
                    <dt>Starting room rate</dt>
                    <dd>
                      {profile.details.roomRate
                        ? `KES ${profile.details.roomRate} / night`
                        : "Not set"}
                    </dd>
                  </div>
                  <div>
                    <dt>Room types</dt>
                    <dd>
                      {profile.details.roomTypes.join(", ") || "Not set"}
                    </dd>
                  </div>
                </>
              ) : (
                <>
                  <div>
                    <dt>Starting consultation fee</dt>
                    <dd>
                      {profile.details.consultationFee
                        ? `KES ${profile.details.consultationFee}`
                        : "Not set"}
                    </dd>
                  </div>
                  {profile.providerType === "hospital" && (
                    <div>
                      <dt>Inpatient beds</dt>
                      <dd>{profile.details.bedCapacity || "Not set"}</dd>
                    </div>
                  )}
                  <div>
                    <dt>Operating hours</dt>
                    <dd>{profile.details.openingHours || "Not set"}</dd>
                  </div>
                </>
              )}
            </dl>
          </section>

          <aside className="provider-dashboard-help">
            <Icon name="verified" size={20} />
            <div>
              <strong>Keep your profile accurate</strong>
              <p>
                Customers use your location and services to decide where to
                book. Update them whenever your details change.
              </p>
            </div>
          </aside>
        </div>
      </main>
    </div>
  );
}

"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState, type FormEvent, type ChangeEvent } from "react";
import Icon from "@/components/Icon";
import ProviderCatalog from "@/components/ProviderCatalog";
import ProviderStaff from "@/components/ProviderStaff";
import ProviderTeam from "@/components/ProviderTeam";
import ProviderRequests from "@/components/ProviderRequests";
import ProviderReviews from "@/components/ProviderReviews";
import {
  getCurrentProvider,
  isCatalogItemExpired,
  logoutProvider,
  providerRoomTypes,
  providerServicesByType,
  updateProvider,
  type ProviderDetails,
  type ProviderCoordinates,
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
  const [coordinates, setCoordinates] = useState<ProviderCoordinates | null>(
    null,
  );
  const [editedDetails, setEditedDetails] = useState<ProviderDetails | null>(
    null,
  );
  const [editingDetails, setEditingDetails] = useState(false);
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
          setEditedDetails(current.details);
          setLocation({
            town: current.details.town || "Kakuma",
            address: current.details.address,
          });
          setCoordinates(current.coordinates);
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
        coordinates,
      });
      setProfile(updated);
      setEditedDetails(updated.details);
      setNotice("Your location has been updated.");
    } catch (error) {
      setPageError(
        error instanceof Error ? error.message : "Could not save your location.",
      );
    }
  };

  const useCurrentLocation = () => {
    setPageError("");
    if (!navigator.geolocation) {
      setPageError("Location access is not available in this browser.");
      return;
    }
    navigator.geolocation.getCurrentPosition(
      ({ coords: current }) => {
        setCoordinates({
          latitude: current.latitude,
          longitude: current.longitude,
        });
        setNotice("Map pin captured. Save your location to publish it.");
      },
      (error) => {
        setPageError(
          error.code === error.PERMISSION_DENIED
            ? "Allow location access in your browser to set a map pin."
            : "Could not detect your location. Try again or enter your address.",
        );
      },
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 60000 },
    );
  };

  const updateEditedDetail = <K extends keyof ProviderDetails>(
    key: K,
    value: ProviderDetails[K],
  ) => {
    setEditedDetails((current) =>
      current ? { ...current, [key]: value } : current,
    );
  };

  const toggleEditedOption = (
    field: "services" | "roomTypes",
    option: string,
  ) => {
    setEditedDetails((current) => {
      if (!current) return current;
      const currentOptions = current[field];
      const nextOptions = currentOptions.includes(option)
        ? currentOptions.filter((item) => item !== option)
        : [...currentOptions, option];
      return field === "services"
        ? { ...current, services: nextOptions }
        : { ...current, roomTypes: nextOptions };
    });
  };

  const saveBusinessDetails = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!profile || !editedDetails) return;
    setPageError("");
    setNotice("");
    try {
      const updated = updateProvider(profile.id, { details: editedDetails });
      setProfile(updated);
      setEditedDetails(updated.details);
      setEditingDetails(false);
      setNotice("Your business details have been saved.");
    } catch (error) {
      setPageError(
        error instanceof Error
          ? error.message
          : "Could not save your business details.",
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

  const setupItems = [
    {
      label: "Business name and licence",
      complete: Boolean(
        profile.details.facilityName.trim() &&
          profile.details.licenseNumber.trim(),
      ),
      target: "provider-profile",
      action: "Review",
      edit: true,
    },
    {
      label: "Business location",
      complete: Boolean(
        profile.details.town.trim() && profile.details.address.trim(),
      ),
      target: "location",
      action: "Update",
      edit: false,
    },
    {
      label: "Services offered",
      complete: profile.details.services.length > 0,
      target: "provider-profile",
      action: "Choose",
      edit: true,
    },
    {
      label: "Business logo",
      complete: Boolean(profile.logoDataUrl),
      target: "branding",
      action: "Add logo",
      edit: false,
    },
  ];
  const setupComplete = setupItems.filter((item) => item.complete).length;
  const setupPercent = Math.round((setupComplete / setupItems.length) * 100);
  const activeListingCount = profile.catalog.filter(
    (item) => item.available && !isCatalogItemExpired(item),
  ).length;
  const town = profile.details.town.trim() || "Kakuma";
  const areaLabel = /,\s*kenya$/i.test(town) ? town : `${town}, Kenya`;
  const openDetailsEditor = () => {
    setEditingDetails(true);
    document.getElementById("provider-profile")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  return (
    <div className="provider-dashboard-page">
      <header className="provider-dashboard-header">
        <Link href="/" className="provider-dashboard-brand">
          <span><Icon name="building" size={18} /></span>
          Karibu <small>Provider portal</small>
        </Link>
        <nav className="provider-dashboard-nav" aria-label="Dashboard sections">
          <a href="#overview" className="active">Overview</a>
          <a href="#location">Location</a>
          <a href="#provider-profile">Services &amp; details</a>
          <a href="#provider-team">Team</a>
          <a href="#listings">Listings</a>
          <a href="#booking-requests">Bookings</a>
          <a href="#customer-reviews">Reviews</a>
        </nav>
        <div className="provider-dashboard-account">
          <span>{profile.email}</span>
          <button type="button" onClick={logout}>
            Log out
          </button>
        </div>
      </header>

      <main className="provider-dashboard-content">
        <section
          id="overview"
          className="provider-dashboard-title provider-dashboard-welcome"
        >
          <div className="provider-dashboard-welcome-copy">
            <span className="provider-eyebrow">YOUR PROVIDER DASHBOARD</span>
            <h1>{profile.details.facilityName}</h1>
            <p>
              Keep your services, prices, and location up to date for your
              customers.
            </p>
          </div>
          <div className="provider-dashboard-title-actions">
            <span className={`tag tag-${profile.providerType}`}>
              {providerLabels[profile.providerType]}
            </span>
            <button
              className="provider-dashboard-edit-button"
              type="button"
              onClick={openDetailsEditor}
            >
              <Icon name="edit" size={15} />
              Edit profile
            </button>
          </div>
        </section>

        <section className="provider-dashboard-setup-banner">
          <div className="provider-dashboard-setup-copy">
            <span className="provider-dashboard-status">
              <i /> PROFILE SETUP
            </span>
            <h2>Make your business easy to find.</h2>
            <p>
              Finish these steps to keep your provider profile complete.
              Listings are visible in local search, but only in this browser.
            </p>
            <div
              className="provider-progress-track"
              role="progressbar"
              aria-label="Profile setup progress"
              aria-valuenow={setupPercent}
              aria-valuemin={0}
              aria-valuemax={100}
            >
              <span style={{ width: `${setupPercent}%` }} />
            </div>
            <strong>{setupComplete} of {setupItems.length} essentials complete</strong>
          </div>
          <div className="provider-dashboard-progress" aria-label={`${setupPercent}% profile complete`}>
            <strong>{setupPercent}%</strong>
            <span>complete</span>
          </div>
        </section>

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

        <div className="provider-dashboard-summary">
          <article>
            <span className="provider-summary-icon"><Icon name="check" size={17} /></span>
            <div><small>SETUP STATUS</small><strong>{setupComplete}/{setupItems.length} complete</strong></div>
          </article>
          <article>
            <span className="provider-summary-icon"><Icon name="menu" size={17} /></span>
            <div><small>ACTIVE LISTINGS</small><strong>{activeListingCount} / {profile.catalog.length} items</strong></div>
          </article>
          <article>
            <span className="provider-summary-icon"><Icon name="location" size={17} /></span>
            <div><small>DEFAULT AREA</small><strong>{areaLabel}</strong></div>
          </article>
        </div>

        <div className="provider-dashboard-workspace">
          <div className="provider-dashboard-primary">
            <section
              id="branding"
              className="provider-dashboard-card provider-logo-card"
            >
              <div className="provider-logo-preview">
                {profile.logoDataUrl ? (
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

            <section
              id="location"
              className="provider-dashboard-card provider-location-card"
            >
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
                <button
                  className="provider-secondary-button provider-location-pin"
                  type="button"
                  onClick={useCurrentLocation}
                >
                  <Icon name="location" size={15} />
                  {coordinates ? "Update map pin" : "Use current location for map pin"}
                </button>
                {coordinates && (
                  <p className="provider-location-coordinates">
                    Map pin: {coordinates.latitude.toFixed(5)},{" "}
                    {coordinates.longitude.toFixed(5)}
                  </p>
                )}
                <button className="provider-primary-button" type="submit">
                  Save location
                </button>
              </form>
            </section>

            <section
              id="provider-profile"
              className="provider-dashboard-card provider-profile-card"
            >
              <div className="provider-dashboard-card-heading">
                <span className="provider-dashboard-icon">
                  <Icon name="building" size={19} />
                </span>
                <div>
                  <span className="provider-eyebrow">BUSINESS PROFILE</span>
                  <h2>Services and details</h2>
                </div>
                <button
                  className="provider-dashboard-edit-button"
                  type="button"
                  aria-expanded={editingDetails}
                  onClick={() => setEditingDetails((editing) => !editing)}
                >
                  <Icon name="edit" size={15} />
                  {editingDetails ? "Close editor" : "Edit"}
                </button>
              </div>

              {editingDetails && editedDetails ? (
                <form
                  className="provider-edit-profile-form"
                  onSubmit={saveBusinessDetails}
                >
                  <label className="provider-field">
                    <span>Business name</span>
                    <input
                      value={editedDetails.facilityName}
                      onChange={(event) =>
                        updateEditedDetail("facilityName", event.target.value)
                      }
                      required
                    />
                  </label>
                  <label className="provider-field">
                    <span>Business / facility licence number</span>
                    <input
                      value={editedDetails.licenseNumber}
                      onChange={(event) =>
                        updateEditedDetail("licenseNumber", event.target.value)
                      }
                      required
                    />
                  </label>

                  {profile.providerType === "hotel" ? (
                    <>
                      <label className="provider-field">
                        <span>Starting room rate (KES / night)</span>
                        <input
                          type="number"
                          min="0"
                          value={editedDetails.roomRate}
                          onChange={(event) =>
                            updateEditedDetail("roomRate", event.target.value)
                          }
                          required
                        />
                      </label>
                      <div className="provider-field-row">
                        <label className="provider-field">
                          <span>Check-in</span>
                          <input
                            type="time"
                            value={editedDetails.checkIn}
                            onChange={(event) =>
                              updateEditedDetail("checkIn", event.target.value)
                            }
                            required
                          />
                        </label>
                        <label className="provider-field">
                          <span>Check-out</span>
                          <input
                            type="time"
                            value={editedDetails.checkOut}
                            onChange={(event) =>
                              updateEditedDetail("checkOut", event.target.value)
                            }
                            required
                          />
                        </label>
                      </div>
                      <fieldset className="provider-choice-group">
                        <legend>Room types</legend>
                        <div className="provider-choice-grid">
                          {providerRoomTypes.map((roomType) => (
                            <label
                              className="provider-checkbox-option"
                              key={roomType}
                            >
                              <input
                                type="checkbox"
                                checked={editedDetails.roomTypes.includes(roomType)}
                                onChange={() =>
                                  toggleEditedOption("roomTypes", roomType)
                                }
                              />
                              {roomType}
                            </label>
                          ))}
                        </div>
                      </fieldset>
                    </>
                  ) : (
                    <>
                      <label className="provider-field">
                        <span>Starting consultation fee (KES)</span>
                        <input
                          type="number"
                          min="0"
                          value={editedDetails.consultationFee}
                          onChange={(event) =>
                            updateEditedDetail(
                              "consultationFee",
                              event.target.value,
                            )
                          }
                          required
                        />
                      </label>
                      <label className="provider-field">
                        <span>Operating hours</span>
                        <input
                          value={editedDetails.openingHours}
                          onChange={(event) =>
                            updateEditedDetail("openingHours", event.target.value)
                          }
                          required
                        />
                      </label>
                      {profile.providerType === "hospital" && (
                        <label className="provider-field">
                          <span>Number of inpatient beds</span>
                          <input
                            type="number"
                            min="0"
                            value={editedDetails.bedCapacity}
                            onChange={(event) =>
                              updateEditedDetail("bedCapacity", event.target.value)
                            }
                            required
                          />
                        </label>
                      )}
                    </>
                  )}

                  <fieldset className="provider-choice-group">
                    <legend>
                      {profile.providerType === "hotel"
                        ? "Amenities and guest services"
                        : profile.providerType === "clinic"
                          ? "Clinical services"
                          : "Departments and hospital services"}
                    </legend>
                    <div className="provider-choice-grid">
                      {providerServicesByType[profile.providerType].map(
                        (service) => (
                          <label
                            className="provider-checkbox-option"
                            key={service}
                          >
                            <input
                              type="checkbox"
                              checked={editedDetails.services.includes(service)}
                              onChange={() =>
                                toggleEditedOption("services", service)
                              }
                            />
                            {service}
                          </label>
                        ),
                      )}
                    </div>
                  </fieldset>
                  <div className="provider-edit-actions">
                    <button
                      className="provider-secondary-button"
                      type="button"
                      onClick={() => {
                        setEditedDetails(profile.details);
                        setEditingDetails(false);
                      }}
                    >
                      Cancel
                    </button>
                    <button className="provider-primary-button" type="submit">
                      Save profile
                    </button>
                  </div>
                </form>
              ) : (
                <>
                  <dl className="provider-dashboard-details">
                    <div>
                      <dt>Business name</dt>
                      <dd>{profile.details.facilityName}</dd>
                    </div>
                    <div>
                      <dt>Licence number</dt>
                      <dd>{profile.details.licenseNumber || "Not set"}</dd>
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
                  <div className="provider-dashboard-chips">
                    {profile.details.services.length ? (
                      profile.details.services.map((service) => (
                        <span key={service}>{service}</span>
                      ))
                    ) : (
                      <span className="provider-dashboard-empty">
                        Add your services
                      </span>
                    )}
                  </div>
                </>
              )}
            </section>
            <ProviderStaff profile={profile} onProfileChange={setProfile} />
            <ProviderTeam profile={profile} onProfileChange={setProfile} />
          </div>

          <aside className="provider-dashboard-aside">
            <section
              id="setup-checklist"
              className="provider-dashboard-card provider-checklist-card"
            >
              <div className="provider-dashboard-card-heading">
                <span className="provider-dashboard-icon">
                  <Icon name="check" size={19} />
                </span>
                <div>
                  <span className="provider-eyebrow">NEXT STEPS</span>
                  <h2>Profile checklist</h2>
                </div>
              </div>
              <p className="provider-checklist-intro">
                A complete profile helps people decide where to stay or get
                care.
              </p>
              <ul className="provider-checklist">
                {setupItems.map((item) => (
                  <li
                    className={item.complete ? "complete" : ""}
                    key={item.label}
                  >
                    <span className="provider-check-icon">
                      <Icon name={item.complete ? "check" : "plus"} size={14} />
                    </span>
                    <span>{item.label}</span>
                    {item.edit ? (
                      <button
                        type="button"
                        onClick={openDetailsEditor}
                        aria-label={`${item.action} ${item.label}`}
                      >
                        {item.complete ? "Edit" : item.action}
                      </button>
                    ) : (
                      <a href={`#${item.target}`}>
                        {item.complete ? "View" : item.action}
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            </section>

            <section className="provider-dashboard-help">
              <span className="provider-dashboard-icon">
                <Icon name="shield" size={19} />
              </span>
              <div>
                <strong>Need a hand?</strong>
                <p>
                  Contact our team if you need help setting up your provider
                  profile.
                </p>
                <a href="mailto:support@karibu.app">Contact provider support</a>
              </div>
            </section>
          </aside>
        </div>
        <div id="listings" className="provider-dashboard-listings">
          <ProviderCatalog
            profile={profile}
            onProfileChange={setProfile}
          />
        </div>
        <div className="provider-dashboard-listings">
          <ProviderRequests providerId={profile.id} />
        </div>
        <div className="provider-dashboard-listings" id="customer-reviews">
          <ProviderReviews providerId={profile.id} />
        </div>
      </main>
    </div>
  );
}

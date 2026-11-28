"use client";

import { useState, type ChangeEvent, type FormEvent } from "react";
import Icon from "@/components/Icon";
import {
  updateProvider,
  isCatalogItemExpired,
  type CatalogItem,
  type CatalogKind,
  type ProviderProfile,
  providerRoomTypes,
} from "@/lib/providerAccounts";

const kindIcons: Record<CatalogKind, string> = {
  menu: "menu",
  product: "building",
  service: "check",
  offer: "star",
};

const emptyForm = {
  name: "",
  description: "",
  section: "",
  priceKes: "",
  originalPriceKes: "",
  available: true,
  expiresAt: "",
  roomType: "",
  guestCapacity: "",
  amenities: "",
};

function itemLabel(profile: ProviderProfile, kind: CatalogKind) {
  if (kind === "menu") return "Menu";
  if (kind === "product") {
    return profile.providerType === "hotel"
      ? "Rooms & products"
      : "Products & care packages";
  }
  if (kind === "service") return "Services";
  return "Offers";
}

function sectionLabel(kind: CatalogKind) {
  if (kind === "menu") return "Menu section";
  if (kind === "product") return "Category";
  if (kind === "service") return "Service category";
  return "Offer category";
}

function itemNameLabel(kind: CatalogKind) {
  if (kind === "menu") return "Dish or menu item";
  if (kind === "product") return "Product or room name";
  if (kind === "service") return "Service name";
  return "Offer title";
}

export default function ProviderCatalog({
  profile,
  onProfileChange,
}: {
  profile: ProviderProfile;
  onProfileChange: (profile: ProviderProfile) => void;
}) {
  const kinds: CatalogKind[] =
    profile.providerType === "hotel"
      ? ["menu", "product", "service", "offer"]
      : ["product", "service", "offer"];
  const [activeKind, setActiveKind] = useState<CatalogKind>(kinds[0]);
  const [formOpen, setFormOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState(emptyForm);
  const [imageDataUrl, setImageDataUrl] = useState<string | null>(null);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  const activeItems = profile.catalog
    .filter((item) => item.kind === activeKind)
    .sort((left, right) => left.name.localeCompare(right.name));
  const isHotelRoom =
    profile.providerType === "hotel" && activeKind === "product";

  const openNewItem = () => {
    setEditingId(null);
    setForm({ ...emptyForm });
    setImageDataUrl(null);
    setError("");
    setNotice("");
    setFormOpen(true);
  };

  const editItem = (item: CatalogItem) => {
    setEditingId(item.id);
    setForm({
      name: item.name,
      description: item.description,
      section: item.section,
      priceKes: String(item.priceKes),
      originalPriceKes:
        item.originalPriceKes === null ? "" : String(item.originalPriceKes),
      available: item.available,
      expiresAt: item.expiresAt,
      roomType: item.roomType ?? "",
      guestCapacity:
        item.guestCapacity === null || item.guestCapacity === undefined
          ? ""
          : String(item.guestCapacity),
      amenities: (item.amenities ?? []).join(", "),
    });
    setImageDataUrl(item.imageDataUrl);
    setError("");
    setNotice("");
    setFormOpen(true);
  };

  const uploadImage = (event: ChangeEvent<HTMLInputElement>) => {
    const input = event.currentTarget;
    const file = input.files?.[0];
    if (!file) return;
    setError("");
    if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
      setError("Choose a JPG, PNG, or WebP listing image.");
      input.value = "";
      return;
    }
    if (file.size > 700_000) {
      setError("Choose an image smaller than 700 KB to fit browser storage.");
      input.value = "";
      return;
    }
    const reader = new FileReader();
    reader.onerror = () => setError("Could not read this image file.");
    reader.onload = () => {
      if (typeof reader.result === "string") setImageDataUrl(reader.result);
      else setError("Could not read this image file.");
    };
    reader.readAsDataURL(file);
    input.value = "";
  };

  const saveItem = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");
    setNotice("");

    const priceKes = Number(form.priceKes);
    const originalPriceKes =
      activeKind === "offer" && form.originalPriceKes.trim()
        ? Number(form.originalPriceKes)
        : null;
    if (!form.name.trim() || !Number.isFinite(priceKes) || priceKes < 0) {
      setError("Enter an item name and a valid price.");
      return;
    }
    if (!imageDataUrl) {
      setError("Add a listing photo before saving.");
      return;
    }
    const guestCapacity = form.guestCapacity.trim()
      ? Number(form.guestCapacity)
      : null;
    if (
      isHotelRoom &&
      guestCapacity !== null &&
      (!Number.isInteger(guestCapacity) || guestCapacity < 1 || guestCapacity > 20)
    ) {
      setError("Enter a room capacity from 1 to 20 guests.");
      return;
    }
    if (
      activeKind === "offer" &&
      (originalPriceKes === null ||
        !Number.isFinite(originalPriceKes) ||
        originalPriceKes <= priceKes)
    ) {
      setError("The original price must be greater than the offer price.");
      return;
    }

    const id =
      editingId ??
      (typeof crypto.randomUUID === "function"
        ? crypto.randomUUID()
        : "");
    if (!id) {
      setError("This browser cannot create catalog items. Please update it.");
      return;
    }

    const item: CatalogItem = {
      id,
      kind: activeKind,
      name: form.name.trim(),
      description: form.description.trim(),
      section: form.section.trim(),
      priceKes,
      originalPriceKes,
      imageDataUrl,
      available: form.available,
      expiresAt: activeKind === "offer" ? form.expiresAt : "",
      roomType: isHotelRoom ? form.roomType.trim() : "",
      guestCapacity: isHotelRoom ? guestCapacity : null,
      amenities: isHotelRoom
        ? form.amenities
            .split(",")
            .map((amenity) => amenity.trim())
            .filter(Boolean)
            .slice(0, 8)
        : [],
    };

    try {
      const catalog = editingId
        ? profile.catalog.map((existing) =>
            existing.id === editingId ? item : existing,
          )
        : [...profile.catalog, item];
      onProfileChange(updateProvider(profile.id, { catalog }));
      setFormOpen(false);
      setNotice(editingId ? "Catalog item updated." : "Catalog item added.");
    } catch (saveError) {
      setError(
        saveError instanceof Error
          ? saveError.message
          : "Could not save this catalog item.",
      );
    }
  };

  const deleteItem = (item: CatalogItem) => {
    if (!window.confirm(`Remove "${item.name}" from your listings?`)) return;
    setError("");
    setNotice("");
    try {
      onProfileChange(
        updateProvider(profile.id, {
          catalog: profile.catalog.filter((existing) => existing.id !== item.id),
        }),
      );
      if (editingId === item.id) setFormOpen(false);
      setNotice("Catalog item removed.");
    } catch (deleteError) {
      setError(
        deleteError instanceof Error
          ? deleteError.message
          : "Could not remove this catalog item.",
      );
    }
  };

  const toggleAvailability = (item: CatalogItem) => {
    setError("");
    setNotice("");
    try {
      onProfileChange(
        updateProvider(profile.id, {
          catalog: profile.catalog.map((existing) =>
            existing.id === item.id
              ? { ...existing, available: !existing.available }
              : existing,
          ),
        }),
      );
      setNotice(
        item.available ? "Listing marked unavailable." : "Listing is available.",
      );
    } catch (updateError) {
      setError(
        updateError instanceof Error
          ? updateError.message
          : "Could not update listing availability.",
      );
    }
  };

  return (
    <section className="provider-dashboard-card provider-catalog-card">
      <div className="provider-dashboard-card-heading">
        <span className="provider-dashboard-icon">
          <Icon name="menu" size={19} />
        </span>
        <div>
          <span className="provider-eyebrow">YOUR LISTINGS</span>
          <h2>Menus, products, services &amp; offers</h2>
        </div>
        <button
          className="provider-primary-button provider-catalog-add"
          type="button"
          onClick={openNewItem}
        >
          <Icon name="plus" size={16} />
          Add listing
        </button>
      </div>

      <p className="provider-catalog-intro">
        Add items with clear descriptions and prices. Edit or pause a listing
        at any time. Listings appear on your customer page for visitors using
        this browser only.
      </p>

      <div className="provider-catalog-tabs" role="tablist" aria-label="Listing type">
        {kinds.map((kind) => {
          const count = profile.catalog.filter((item) => item.kind === kind).length;
          return (
            <button
              key={kind}
              id={`catalog-tab-${kind}`}
              className={activeKind === kind ? "active" : ""}
              type="button"
              role="tab"
              aria-selected={activeKind === kind}
              aria-controls="provider-catalog-panel"
              onClick={() => {
                setActiveKind(kind);
                setFormOpen(false);
                setError("");
                setNotice("");
              }}
            >
              {itemLabel(profile, kind)}
              <span>{count}</span>
            </button>
          );
        })}
      </div>

      <div
        id="provider-catalog-panel"
        className="provider-catalog-panel"
        role="tabpanel"
        aria-labelledby={`catalog-tab-${activeKind}`}
      >
        {error && <p className="provider-form-error" role="alert">{error}</p>}
        {notice && (
          <p className="provider-dashboard-notice" role="status">{notice}</p>
        )}

        {formOpen && (
          <form className="provider-catalog-form" onSubmit={saveItem}>
            <div className="provider-catalog-form-heading">
              <div>
                <span className="provider-eyebrow">
                  {editingId ? "UPDATE LISTING" : "NEW LISTING"}
                </span>
                <h3>{editingId ? "Edit item" : `Add ${itemLabel(profile, activeKind).toLowerCase()}`}</h3>
              </div>
              <button
                type="button"
                className="provider-catalog-close"
                onClick={() => {
                  setFormOpen(false);
                  setError("");
                }}
                aria-label="Close listing form"
              >
                <Icon name="close" size={17} />
              </button>
            </div>

            <div className="provider-catalog-fields">
              <label className="provider-field">
                <span>{itemNameLabel(activeKind)}</span>
                <input
                  value={form.name}
                  onChange={(event) =>
                    setForm((current) => ({ ...current, name: event.target.value }))
                  }
                  required
                  maxLength={80}
                  placeholder="e.g. Family room or general consultation"
                />
              </label>
              <label className="provider-field">
                <span>{sectionLabel(activeKind)} (optional)</span>
                <input
                  value={form.section}
                  onChange={(event) =>
                    setForm((current) => ({
                      ...current,
                      section: event.target.value,
                    }))
                  }
                  maxLength={48}
                  placeholder={
                    activeKind === "menu"
                      ? "e.g. Breakfast"
                      : activeKind === "offer"
                        ? "e.g. Weekend special"
                        : "e.g. Outpatient care"
                  }
                />
              </label>
              <label className="provider-field">
                <span>
                  {activeKind === "offer"
                    ? "Offer price (KES)"
                    : isHotelRoom
                      ? "Rate per night (KES)"
                    : activeKind === "service"
                      ? "Price or fee (KES)"
                      : "Price (KES)"}
                </span>
                <input
                  type="number"
                  min="0"
                  step="1"
                  value={form.priceKes}
                  onChange={(event) =>
                    setForm((current) => ({
                      ...current,
                      priceKes: event.target.value,
                    }))
                  }
                  required
                  placeholder="e.g. 500"
                />
              </label>
              {isHotelRoom && (
                <>
                  <label className="provider-field">
                    <span>Room type (optional)</span>
                    <input
                      list="provider-room-types"
                      value={form.roomType}
                      onChange={(event) =>
                        setForm((current) => ({
                          ...current,
                          roomType: event.target.value,
                        }))
                      }
                      maxLength={48}
                      placeholder="e.g. Family"
                    />
                    <datalist id="provider-room-types">
                      {providerRoomTypes.map((roomType) => (
                        <option key={roomType} value={roomType} />
                      ))}
                    </datalist>
                  </label>
                  <label className="provider-field">
                    <span>Guests per room (optional)</span>
                    <input
                      type="number"
                      min="1"
                      max="20"
                      step="1"
                      value={form.guestCapacity}
                      onChange={(event) =>
                        setForm((current) => ({
                          ...current,
                          guestCapacity: event.target.value,
                        }))
                      }
                      placeholder="e.g. 2"
                    />
                  </label>
                  <label className="provider-field provider-catalog-description">
                    <span>Room amenities (comma-separated, optional)</span>
                    <input
                      value={form.amenities}
                      onChange={(event) =>
                        setForm((current) => ({
                          ...current,
                          amenities: event.target.value,
                        }))
                      }
                      maxLength={240}
                      placeholder="e.g. Wi-Fi, breakfast, private bathroom"
                    />
                  </label>
                </>
              )}
              {activeKind === "offer" && (
                <>
                  <label className="provider-field">
                    <span>Original price (KES)</span>
                    <input
                      type="number"
                      min="0"
                      step="1"
                      value={form.originalPriceKes}
                      onChange={(event) =>
                        setForm((current) => ({
                          ...current,
                          originalPriceKes: event.target.value,
                        }))
                      }
                      required
                      placeholder="Price before the offer"
                    />
                  </label>
                  <label className="provider-field">
                    <span>Offer valid until (optional)</span>
                    <input
                      type="date"
                      value={form.expiresAt}
                      onChange={(event) =>
                        setForm((current) => ({
                          ...current,
                          expiresAt: event.target.value,
                        }))
                      }
                    />
                  </label>
                </>
              )}
              <label className="provider-field provider-catalog-image-field">
                <span>Listing photo (required)</span>
                <input
                  type="file"
                  accept="image/png,image/jpeg,image/webp"
                  onChange={uploadImage}
                />
                <small>JPG, PNG, or WebP up to 700 KB.</small>
              </label>
              <label className="provider-field provider-catalog-description">
                <span>Description</span>
                <textarea
                  value={form.description}
                  onChange={(event) =>
                    setForm((current) => ({
                      ...current,
                      description: event.target.value,
                    }))
                  }
                  rows={3}
                  maxLength={240}
                  placeholder="Describe what is included or what customers should know"
                />
              </label>
            </div>

            <label className="provider-catalog-availability">
              <input
                type="checkbox"
                checked={form.available}
                onChange={(event) =>
                  setForm((current) => ({
                    ...current,
                    available: event.target.checked,
                  }))
                }
              />
              <span>
                <strong>Available</strong>
                <small>Turn this off to pause the listing without deleting it.</small>
              </span>
            </label>
            {imageDataUrl && (
              <div className="provider-catalog-image-preview">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={imageDataUrl} alt="Listing preview" />
                <button
                  className="provider-remove-logo"
                  type="button"
                  onClick={() => setImageDataUrl(null)}
                >
                  Remove photo
                </button>
              </div>
            )}

            <div className="provider-edit-actions">
              <button
                className="provider-secondary-button"
                type="button"
                onClick={() => setFormOpen(false)}
              >
                Cancel
              </button>
              <button className="provider-primary-button" type="submit">
                {editingId ? "Save changes" : "Add listing"}
              </button>
            </div>
          </form>
        )}

        {activeItems.length ? (
          <div className="provider-catalog-list">
            {activeItems.map((item) => {
              const expired = isCatalogItemExpired(item);
              return (
              <article
                className={`provider-catalog-item ${item.available && !expired ? "" : "paused"}`}
                key={item.id}
              >
                {item.imageDataUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    className="provider-catalog-item-photo"
                    src={item.imageDataUrl}
                    alt=""
                  />
                ) : (
                  <span className="provider-catalog-item-icon">
                    <Icon name={kindIcons[item.kind]} size={18} />
                  </span>
                )}
                <div className="provider-catalog-item-copy">
                  <div className="provider-catalog-item-title">
                    <h3>{item.name}</h3>
                    <span className={`provider-catalog-state ${item.available && !expired ? "available" : ""}`}>
                      {expired ? "Expired" : item.available ? "Available" : "Paused"}
                    </span>
                  </div>
                  {item.section && (
                    <span className="provider-catalog-section">{item.section}</span>
                  )}
                  {isHotelRoom && item.roomType && (
                    <span className="provider-catalog-section">{item.roomType} room</span>
                  )}
                  {isHotelRoom && item.guestCapacity && (
                    <span className="provider-catalog-section">
                      Sleeps {item.guestCapacity}
                    </span>
                  )}
                  {item.description && (
                    <p className="provider-catalog-description-text">
                      {item.description}
                    </p>
                  )}
                  <div className="provider-catalog-price">
                    {item.originalPriceKes !== null && (
                      <del>KES {item.originalPriceKes}</del>
                    )}
                    <strong>
                      KES {item.priceKes}
                      {isHotelRoom ? " / night" : ""}
                    </strong>
                    {item.expiresAt && (
                      <small>Until {item.expiresAt}</small>
                    )}
                  </div>
                  {isHotelRoom && item.amenities && item.amenities.length > 0 && (
                    <div className="provider-catalog-amenities">
                      {item.amenities.map((amenity) => (
                        <span key={amenity}>{amenity}</span>
                      ))}
                    </div>
                  )}
                </div>
                <div className="provider-catalog-item-actions">
                  <button
                    type="button"
                    onClick={() => editItem(item)}
                    aria-label={`Edit ${item.name}`}
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => toggleAvailability(item)}
                    aria-label={`${item.available ? "Pause" : "Resume"} ${item.name}`}
                  >
                    {item.available ? "Pause" : "Resume"}
                  </button>
                  <button
                    type="button"
                    className="danger"
                    onClick={() => deleteItem(item)}
                    aria-label={`Delete ${item.name}`}
                  >
                    Delete
                  </button>
                </div>
              </article>
              );
            })}
          </div>
        ) : !formOpen ? (
          <div className="provider-catalog-empty">
            <span><Icon name={kindIcons[activeKind]} size={22} /></span>
            <strong>No {itemLabel(profile, activeKind).toLowerCase()} yet</strong>
            <p>Add your first listing to help customers understand what you provide.</p>
            <button className="provider-secondary-button" type="button" onClick={openNewItem}>
              <Icon name="plus" size={15} /> Add {itemLabel(profile, activeKind).toLowerCase()}
            </button>
          </div>
        ) : null}
      </div>
    </section>
  );
}

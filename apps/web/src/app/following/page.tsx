"use client";
import { useMemo } from "react";
import Link from "next/link";
import { places, services, getPlace, formatKes, formatCount, followerCount, saveFollowing } from "@/lib/data";
import Icon from "@/components/Icon";
import BottomNav from "@/components/BottomNav";
import ProductImage from "@/components/ProductImage";
import DesktopPageLayout from "@/components/DesktopPageLayout";
import { getPublicProviders, type ProviderProfile } from "@/lib/providerAccounts";
import useLocalStorageRevision from "@/lib/useLocalStorageRevision";
import useFollowing from "@/lib/useFollowing";

export default function Following() {
  const ids = useFollowing();
  const providerRevision = useLocalStorageRevision("karibu:providers-updated");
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
            : "Could not load followed provider listings.",
      };
    }
  }, [providerRevision]);
  const followingPlaces = places.filter((p) => ids.includes(p.id));
  const followingServices = services.filter((s) => ids.includes(s.id));
  const followingProviders = providerProfiles.filter((provider) =>
    ids.includes(`provider-${provider.id}`),
  );
  const remove = (id: string) => {
    const next = ids.filter((x) => x !== id);
    saveFollowing(next);
  };
  return (
    <DesktopPageLayout activeHref="/following">
      <div className="phone-frame">
        <div className="app-page-content" style={{ position: "relative", zIndex: 1, padding: "56px 20px 120px" }}>
        <h1 className="h1" style={{ marginBottom: 12 }}>Following</h1>
        {providerError && (
          <p className="provider-form-error" role="alert">{providerError}</p>
        )}
        {followingPlaces.length === 0 && followingServices.length === 0 && followingProviders.length === 0 ? (
          <p className="small">You are not following anything yet. Tap Follow on a hotel, clinic, hospital or service offer to see it here.</p>
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {followingPlaces.length > 0 && <h2 className="h2" style={{ marginTop: 8, marginBottom: 0 }}>Places</h2>}
            {followingPlaces.map((p) => (
              <div key={p.id} className="list-item" style={{ justifyContent: "space-between" }}>
                <Link href={`/place/${p.id}`} style={{ display: "flex", alignItems: "center", gap: 12, flex: 1, textDecoration: "none", color: "inherit" }}>
                  <div className={`thumb thumb-${p.category}`}><Icon name="bell" size={22} /></div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontWeight: 700, fontSize: 14 }}>{p.name}</div>
                    <p className="small" style={{ marginTop: 2 }}>{p.address} · {p.distanceKm} km · {formatCount(followerCount(p, ids))} followers</p>
                  </div>
                </Link>
                <button onClick={() => remove(p.id)} aria-label={`Unfollow ${p.name}`} style={{ background: "none", border: 0, cursor: "pointer", color: "var(--muted)" }}><Icon name="close" size={18} /></button>
              </div>
            ))}
            {followingProviders.length > 0 && <h2 className="h2" style={{ marginTop: 8, marginBottom: 0 }}>Provider listings</h2>}
            {followingProviders.map((provider) => {
              const providerPlaceId = `provider-${provider.id}`;
              const place = {
                id: providerPlaceId,
                name: provider.details.facilityName,
                category: provider.providerType,
                address: [provider.details.address, provider.details.town].filter(Boolean).join(", "),
                distanceKm: 0,
                rating: 0,
                reviewCount: 0,
                openNow: true,
                verified: false,
                followers: 0,
              };
              return (
                <div key={provider.id} className="list-item" style={{ justifyContent: "space-between" }}>
                  <Link href={`/provider-place?id=${encodeURIComponent(provider.id)}`} style={{ display: "flex", alignItems: "center", gap: 12, flex: 1, textDecoration: "none", color: "inherit" }}>
                    <div className={`thumb thumb-${provider.providerType}`}>
                      {provider.logoDataUrl ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={provider.logoDataUrl} alt="" />
                      ) : (
                        <Icon name={provider.providerType === "hotel" ? "building" : provider.providerType === "clinic" ? "clinic" : "shield"} size={22} />
                      )}
                    </div>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ fontWeight: 700, fontSize: 14 }}>{provider.details.facilityName}</div>
                      <p className="small" style={{ marginTop: 2 }}>
                        {[provider.details.address, provider.details.town].filter(Boolean).join(", ")} · {formatCount(followerCount(place, ids))} followers
                      </p>
                    </div>
                  </Link>
                  <button onClick={() => remove(providerPlaceId)} aria-label={`Unfollow ${provider.details.facilityName}`} style={{ background: "none", border: 0, cursor: "pointer", color: "var(--muted)" }}>
                    <Icon name="close" size={18} />
                  </button>
                </div>
              );
            })}
            {followingServices.length > 0 && <h2 className="h2" style={{ marginTop: 8, marginBottom: 0 }}>Service offers</h2>}
            {followingServices.map((s) => (
              <div key={s.id} className="list-item" style={{ justifyContent: "space-between" }}>
                <Link href={`/place/${s.placeId}`} style={{ display: "flex", alignItems: "center", gap: 12, flex: 1, textDecoration: "none", color: "inherit" }}>
                  <ProductImage src={s.imageUrl} alt={s.name} size={46} />
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontWeight: 700, fontSize: 14 }}>{s.name}</div>
                    <p className="small" style={{ marginTop: 2 }}>{formatKes(s.priceKes)} · {getPlace(s.placeId)?.name}</p>
                  </div>
                </Link>
                <button onClick={() => remove(s.id)} aria-label={`Unfollow ${s.name}`} style={{ background: "none", border: 0, cursor: "pointer", color: "var(--muted)" }}><Icon name="close" size={18} /></button>
              </div>
            ))}
          </div>
        )}
        </div>
        <BottomNav />
      </div>
    </DesktopPageLayout>
  );
}

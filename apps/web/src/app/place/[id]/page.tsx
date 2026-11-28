"use client";
import { Suspense, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { getPlace, getRooms, getDoctors, getServices, getMenuSections, loadSaved, saveSaved, loadFollowing, saveFollowing } from "@/lib/data";
import { formatKes, formatCount, followerCount } from "@karibu/shared";
import BottomNav from "@/components/BottomNav";
import Icon from "@/components/Icon";
import MapboxMap from "@/components/MapboxMap";
import ProductImage from "@/components/ProductImage";
import DesktopPageLayout from "@/components/DesktopPageLayout";

function PlaceDetailContent() {
  const params = useParams();
  const id = String(params?.id ?? "");
  const place = getPlace(id);
  const [saved, setSaved] = useState<boolean>(() => (typeof window !== "undefined" ? loadSaved().includes(id) : false));
  const [followingIds, setFollowingIds] = useState<string[]>(() => (typeof window !== "undefined" ? loadFollowing() : []));
  const following = followingIds.includes(id);
  const toggleSave = () => {
    const cur = loadSaved();
    const next = saved ? cur.filter((x) => x !== id) : [...cur, id];
    saveSaved(next); setSaved(!saved);
  };
  const toggleFollowing = (targetId: string) => {
    const next = followingIds.includes(targetId) ? followingIds.filter((x) => x !== targetId) : [...followingIds, targetId];
    setFollowingIds(next);
    saveFollowing(next);
  };
  if (!place) return <div className="phone-frame"><div style={{ padding: 40 }}>Not found</div><BottomNav /></div>;

  const rooms = getRooms(id);
  const doctors = getDoctors(id);
  const services = getServices(id);
  const menuSections = getMenuSections(id);

  return (
    <div className="phone-frame">
      <div className="app-page-content" style={{ position: "relative", zIndex: 1, padding: "56px 20px 120px" }}>
        <Link href="/" style={{ display: "inline-flex", alignItems: "center", gap: 6, marginBottom: 12, textDecoration: "none", color: "var(--ink)", fontWeight: 600 }}><Icon name="back" size={18} />Back</Link>
        <div style={{ height: 160, borderRadius: 26, background: "linear-gradient(135deg,#0b4a37,#3fd39b)", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 16, color: "#fff" }}><Icon name={place.category === "hotel" ? "building" : place.category === "clinic" ? "clinic" : "shield"} size={64} /></div>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8 }}>
          <h1 className="h1">{place.name}</h1>
          <span className={`tag tag-${place.category}`}>{place.category}</span>
        </div>
        <p className="small" style={{ marginTop: 4, display: "flex", alignItems: "center", gap: 6 }}>{place.address} · {place.distanceKm} km · <Icon name="star" size={14} style={{ color: "#f5a524" }} /> {place.rating} ({place.reviewCount}) · {formatCount(followerCount(place, followingIds))} followers</p>
        <p className="small" style={{ marginTop: 2 }}>{place.openNow ? "● Open now" : "Closed"} {place.verified ? "· Verified" : ""}</p>
        <div style={{ display: "flex", gap: 10, marginTop: 10 }}>
          <button onClick={toggleSave} className="btn btn-ghost" style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", gap: 8, color: saved ? "#0b7a52" : undefined }}><Icon name="heart" size={18} />{saved ? "Saved" : "Save place"}</button>
          <button onClick={() => toggleFollowing(id)} className="btn btn-ghost" style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", gap: 8, color: following ? "#0b7a52" : undefined }}><Icon name="bell" size={18} />{following ? "Following" : "Follow"} · {formatCount(followerCount(place, followingIds))}</button>
        </div>
        <div style={{ marginTop: 16 }}><MapboxMap singleId={place.id} height={180} /></div>

        <h2 className="h2" style={{ marginTop: 20, marginBottom: 4 }}>Menu</h2>
        <p className="small">What {place.name} provides</p>
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {menuSections.map((group) => (
            <div key={group.section} className="glass card">
              <div style={{ fontSize: 12, fontWeight: 700, color: "#0b7a52", textTransform: "uppercase", marginBottom: 8 }}>{group.section}</div>
              {group.items.map((m) => (
                <div key={m.id} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10, padding: "8px 0", borderBottom: "1px solid var(--glass-border)" }}>
                  <ProductImage src={m.imageUrl} alt={m.name} size={44} />
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontWeight: 700, fontSize: 14 }}>{m.name}</div>
                    <div className="small">{m.description}</div>
                  </div>
                  <div style={{ fontWeight: 700, fontSize: 13, whiteSpace: "nowrap" }}>{m.priceKes === 0 ? "Free" : formatKes(m.priceKes)}</div>
                </div>
              ))}
            </div>
          ))}
        </div>

        {place.category === "hotel" && (
          <>
            <h2 className="h2" style={{ marginTop: 20, marginBottom: 8 }}>Rooms</h2>
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {rooms.map((r) => (
                <div key={r.id} className="glass card" style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10 }}>
                  <ProductImage src={r.imageUrl} alt={r.name} size={46} />
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontWeight: 700 }}>{r.name}</div>
                    <div className="small">{formatKes(r.priceKes)} / night</div>
                  </div>
                  <Link href={`/book/hotel?place=${place.id}&room=${r.id}`} className="btn btn-primary" style={{ height: 40, padding: "0 14px", fontSize: 13 }}>Book</Link>
                </div>
              ))}
            </div>
          </>
        )}

        {(place.category === "clinic" || place.category === "hospital") && (
          <>
            <h2 className="h2" style={{ marginTop: 20, marginBottom: 8 }}>Doctors</h2>
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {doctors.map((d) => (
                <div key={d.id} className="glass card">
                  <div style={{ fontWeight: 700 }}>{d.name}</div>
                  <div className="small">{d.specialty}</div>
                </div>
              ))}
            </div>
            <h2 className="h2" style={{ marginTop: 20, marginBottom: 8 }}>Services</h2>
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {services.map((s) => (
                <div key={s.id} className="glass card" style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10 }}>
                  <ProductImage src={s.imageUrl} alt={s.name} size={46} />
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontWeight: 700 }}>{s.name}</div>
                    <div className="small">{formatKes(s.priceKes)} · Service offer</div>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <button
                      onClick={() => toggleFollowing(s.id)}
                      aria-label={followingIds.includes(s.id) ? `Unfollow ${s.name}` : `Follow ${s.name}`}
                      className="btn btn-ghost"
                      style={{ width: 38, height: 38, padding: 0, display: "flex", alignItems: "center", justifyContent: "center", color: followingIds.includes(s.id) ? "#0b7a52" : undefined }}
                    ><Icon name="bell" size={18} /></button>
                    <Link href={`/book/clinic?place=${place.id}&service=${s.id}`} className="btn btn-primary" style={{ height: 40, padding: "0 14px", fontSize: 13 }}>Book</Link>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}

        <div style={{ marginTop: 20 }}>
          <Link href={`/review?place=${place.id}`} className="btn btn-ghost" style={{ width: "100%" }}>Write a review</Link>
        </div>
      </div>
      <BottomNav />
    </div>
  );
}
export default function PlaceDetail() {
  return (
    <DesktopPageLayout activeHref="/search">
      <Suspense fallback={<div className="phone-frame"><div style={{ padding: 40 }}>Loading...</div></div>}>
        <PlaceDetailContent />
      </Suspense>
    </DesktopPageLayout>
  );
}

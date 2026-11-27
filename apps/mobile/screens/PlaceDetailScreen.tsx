import { useState } from "react";
import { StyleSheet, Text, View, ScrollView, TouchableOpacity } from "react-native";
import { getPlace, getRooms, getDoctors, getServices, getMenuSections, formatKes, formatCount, followerCount, categoryLabel } from "@karibu/shared";
import { loadSaved, saveSaved, loadFollowing, saveFollowing } from "../storage";
import BottomNav from "../components/BottomNav";
import Icon from "../components/Icon";
import MapboxMap from "../components/MapboxMap";
import ProductImage from "../components/ProductImage";
import { INK, INK2, MUTED, GLASS, GLASS_BORDER } from "../theme";

export default function PlaceDetailScreen({ params, navigate, goBack }: any) {
  const place = getPlace(params?.id);
  const [saved, setSaved] = useState(() => loadSaved().includes(params?.id));
  const [followingIds, setFollowingIds] = useState<string[]>(() => loadFollowing());
  const following = followingIds.includes(String(params?.id ?? ""));
  const toggleFollowing = (id: string) => {
    const next = followingIds.includes(id) ? followingIds.filter((x) => x !== id) : [...followingIds, id];
    setFollowingIds(next);
    saveFollowing(next);
  };
  if (!place) return <View style={styles.root}><Text style={{ padding: 40 }}>Not found</Text></View>;
  const rooms = getRooms(place.id);
  const doctors = getDoctors(place.id);
  const services = getServices(place.id);
  const menuSections = getMenuSections(place.id);
  const toggleSave = () => {
    const cur = loadSaved();
    const next = saved ? cur.filter((x) => x !== place.id) : [...cur, place.id];
    saveSaved(next); setSaved(!saved);
  };
  return (
    <View style={styles.root}>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <TouchableOpacity onPress={goBack}><Text style={styles.back}>← Back</Text></TouchableOpacity>
        <View style={styles.hero}><Icon name={place.category === "hotel" ? "building" : place.category === "clinic" ? "clinic" : "shield"} size={64} color="#fff" /></View>
        <View style={[styles.rowBetween, { flexWrap: "wrap" }]}>
          <Text style={styles.h1}>{place.name}</Text>
          <View style={[styles.tag, { backgroundColor: place.category === "hotel" ? "#fff3dc" : place.category === "clinic" ? "#dff6ea" : "#e3f0ff" }]}>
            <Text style={styles.tagText}>{categoryLabel(place.category)}</Text>
          </View>
        </View>
        <Text style={styles.small}>{place.address} · {place.distanceKm} km · ⭐ {place.rating} ({place.reviewCount}) · {formatCount(followerCount(place, followingIds))} followers</Text>
        <Text style={styles.small}>{place.openNow ? "● Open now" : "Closed"} {place.verified ? "· Verified" : ""}</Text>
        <View style={styles.btnRow}>
          <TouchableOpacity style={[styles.btnGhost, { flex: 1, marginTop: 0 }]} onPress={toggleSave}>
            <View style={{ flexDirection: "row", alignItems: "center", gap: 8 }}>
              <Icon name="heart" size={18} color={saved ? "#0b7a52" : INK} />
              <Text style={[styles.btnGhostText, saved && { color: "#0b7a52" }]}>{saved ? "Saved" : "Save place"}</Text>
            </View>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.btnGhost, { flex: 1, marginTop: 0 }]} onPress={() => toggleFollowing(place.id)}>
            <View style={{ flexDirection: "row", alignItems: "center", gap: 8 }}>
              <Icon name="bell" size={18} color={following ? "#0b7a52" : INK} />
              <Text style={[styles.btnGhostText, following && { color: "#0b7a52" }]}>{following ? "Following" : "Follow"} · {formatCount(followerCount(place, followingIds))}</Text>
            </View>
          </TouchableOpacity>
        </View>
        <MapboxMap singleId={place.id} height={180} />

        <Text style={styles.h2}>Menu</Text>
        <Text style={styles.small}>What {place.name} provides</Text>
        {menuSections.map((group) => (
          <View key={group.section} style={styles.menuGroup}>
            <Text style={styles.menuSection}>{group.section}</Text>
            {group.items.map((m) => (
              <View key={m.id} style={styles.menuRow}>
                <ProductImage uri={m.imageUrl} size={44} />
                <View style={{ flex: 1 }}>
                  <Text style={styles.cardTitle}>{m.name}</Text>
                  <Text style={styles.small}>{m.description}</Text>
                </View>
                <Text style={styles.menuPrice}>{m.priceKes === 0 ? "Free" : formatKes(m.priceKes)}</Text>
              </View>
            ))}
          </View>
        ))}

        {place.category === "hotel" && (
          <>
            <Text style={styles.h2}>Rooms</Text>
            {rooms.map((r: any) => (
              <View key={r.id} style={styles.card}>
                <ProductImage uri={r.imageUrl} size={46} />
                <View style={{ flex: 1 }}>
                  <Text style={styles.cardTitle}>{r.name}</Text>
                  <Text style={styles.small}>{formatKes(r.priceKes)} / night</Text>
                </View>
                <TouchableOpacity style={styles.btnPrimary} onPress={() => navigate("bookHotel", { place: place.id, room: r.id })}>
                  <Text style={styles.btnPrimaryText}>Book</Text>
                </TouchableOpacity>
              </View>
            ))}
          </>
        )}

        {(place.category === "clinic" || place.category === "hospital") && (
          <>
            <Text style={styles.h2}>Doctors</Text>
            {doctors.map((d: any) => (
              <View key={d.id} style={styles.card}>
                <Text style={styles.cardTitle}>{d.name}</Text>
                <Text style={styles.small}>{d.specialty}</Text>
              </View>
            ))}
            <Text style={styles.h2}>Services</Text>
            {services.map((s: any) => (
              <View key={s.id} style={styles.card}>
                <ProductImage uri={s.imageUrl} size={46} />
                <View style={{ flex: 1 }}>
                  <Text style={styles.cardTitle}>{s.name}</Text>
                  <Text style={styles.small}>{formatKes(s.priceKes)} · Service offer</Text>
                </View>
                <View style={styles.cardActions}>
                  <TouchableOpacity
                    style={styles.iconBtn}
                    onPress={() => toggleFollowing(s.id)}
                    accessibilityLabel={followingIds.includes(s.id) ? `Unfollow ${s.name}` : `Follow ${s.name}`}
                  >
                    <Icon name="bell" size={18} color={followingIds.includes(s.id) ? "#0b7a52" : INK} />
                  </TouchableOpacity>
                  <TouchableOpacity style={styles.btnPrimary} onPress={() => navigate("bookClinic", { place: place.id, service: s.id })}>
                    <Text style={styles.btnPrimaryText}>Book</Text>
                  </TouchableOpacity>
                </View>
              </View>
            ))}
          </>
        )}

        <TouchableOpacity style={styles.btnGhost} onPress={() => navigate("review", { place: place.id })}>
          <Text style={styles.btnGhostText}>Write a review</Text>
        </TouchableOpacity>
      </ScrollView>
      <BottomNav navigate={navigate} active="" />
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: "#f5f4ef" },
  scroll: { padding: 20, paddingTop: 56, paddingBottom: 120 },
  back: { fontWeight: "600", color: INK, marginBottom: 12 },
  hero: { height: 160, borderRadius: 26, backgroundColor: "#17805e", alignItems: "center", justifyContent: "center", marginBottom: 16 },
  rowBetween: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", gap: 8, marginBottom: 4 },
  h1: { fontSize: 24, fontWeight: "700", color: INK, flex: 1 },
  h2: { fontSize: 19, fontWeight: "700", color: INK, marginTop: 16, marginBottom: 8 },
  small: { fontSize: 12.5, color: MUTED, marginTop: 2 },
  tag: { paddingHorizontal: 9, paddingVertical: 4, borderRadius: 999 },
  tagText: { fontSize: 10.5, fontWeight: "700", color: "#0b5a41" },
  card: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", gap: 8, padding: 12, borderRadius: 20, backgroundColor: GLASS, borderWidth: 1, borderColor: GLASS_BORDER, marginBottom: 10 },
  cardActions: { flexDirection: "row", alignItems: "center", gap: 8 },
  iconBtn: { width: 34, height: 34, borderRadius: 17, backgroundColor: GLASS, borderWidth: 1, borderColor: GLASS_BORDER, alignItems: "center", justifyContent: "center" },
  cardTitle: { fontWeight: "700", fontSize: 14, color: INK },
  menuGroup: { marginTop: 10, padding: 12, borderRadius: 20, backgroundColor: GLASS, borderWidth: 1, borderColor: GLASS_BORDER },
  menuSection: { fontSize: 12, fontWeight: "700", color: "#0b7a52", textTransform: "uppercase", marginBottom: 8 },
  menuRow: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", gap: 10, paddingVertical: 8, borderBottomWidth: 1, borderBottomColor: GLASS_BORDER },
  menuPrice: { fontWeight: "700", fontSize: 13, color: INK2 },
  btnPrimary: { height: 40, paddingHorizontal: 14, borderRadius: 999, backgroundColor: INK2, alignItems: "center", justifyContent: "center" },
  btnPrimaryText: { color: "#fff", fontWeight: "700", fontSize: 13 },
  btnRow: { flexDirection: "row", gap: 10, marginTop: 10 },
  btnGhost: { marginTop: 10, height: 44, borderRadius: 999, backgroundColor: GLASS, borderWidth: 1, borderColor: GLASS_BORDER, alignItems: "center", justifyContent: "center" },
  btnGhostText: { color: INK, fontWeight: "600" },
  map: { position: "relative", height: 180, borderRadius: 26, backgroundColor: "#eaf8f0", borderWidth: 1, borderColor: GLASS_BORDER, marginVertical: 16, overflow: "hidden", alignItems: "center", justifyContent: "center" },
  pin: { width: 30, height: 30, borderRadius: 15, backgroundColor: INK2, alignItems: "center", justifyContent: "center" },
});

import { useState, useEffect } from "react";
import { StyleSheet, Text, View, ScrollView, TouchableOpacity } from "react-native";
import { getPlace, getRooms, getDoctors, getServices, emoji, formatKes, categoryLabel, categoryColor } from "@karibu/shared";
import { loadSaved, saveSaved } from "../storage";
import BottomNav from "../components/BottomNav";
import Icon from "../components/Icon";
import MapboxMap from "../components/MapboxMap";
import { INK, INK2, MUTED, GLASS, GLASS_BORDER } from "../theme";

export default function PlaceDetailScreen({ params, navigate, goBack }: any) {
  const place = getPlace(params?.id);
  const [saved, setSaved] = useState(false);
  useEffect(() => { setSaved(loadSaved().includes(params?.id)); }, [params?.id]);
  if (!place) return <View style={styles.root}><Text style={{ padding: 40 }}>Not found</Text></View>;
  const rooms = getRooms(place.id);
  const doctors = getDoctors(place.id);
  const services = getServices(place.id);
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
        <Text style={styles.small}>{place.address} · {place.distanceKm} km · ⭐ {place.rating} ({place.reviewCount})</Text>
        <Text style={styles.small}>{place.openNow ? "● Open now" : "Closed"} {place.verified ? "· Verified" : ""}</Text>
        <TouchableOpacity style={styles.btnGhost} onPress={toggleSave}>
          <View style={{ flexDirection: "row", alignItems: "center", gap: 8 }}>
            <Icon name="heart" size={18} color={INK} />
            <Text style={styles.btnGhostText}>{saved ? "Saved" : "Save place"}</Text>
          </View>
        </TouchableOpacity>
        <MapboxMap singleId={place.id} height={180} />

        {place.category === "hotel" && (
          <>
            <Text style={styles.h2}>Rooms</Text>
            {rooms.map((r: any) => (
              <View key={r.id} style={styles.card}>
                <View>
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
                <View>
                  <Text style={styles.cardTitle}>{s.name}</Text>
                  <Text style={styles.small}>{formatKes(s.priceKes)}</Text>
                </View>
                <TouchableOpacity style={styles.btnPrimary} onPress={() => navigate("bookClinic", { place: place.id, service: s.id })}>
                  <Text style={styles.btnPrimaryText}>Book</Text>
                </TouchableOpacity>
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
  card: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", padding: 12, borderRadius: 20, backgroundColor: GLASS, borderWidth: 1, borderColor: GLASS_BORDER, marginBottom: 10 },
  cardTitle: { fontWeight: "700", fontSize: 14, color: INK },
  btnPrimary: { height: 40, paddingHorizontal: 14, borderRadius: 999, backgroundColor: INK2, alignItems: "center", justifyContent: "center" },
  btnPrimaryText: { color: "#fff", fontWeight: "700", fontSize: 13 },
  btnGhost: { marginTop: 10, height: 44, borderRadius: 999, backgroundColor: GLASS, borderWidth: 1, borderColor: GLASS_BORDER, alignItems: "center", justifyContent: "center" },
  btnGhostText: { color: INK, fontWeight: "600" },
  map: { position: "relative", height: 180, borderRadius: 26, backgroundColor: "#eaf8f0", borderWidth: 1, borderColor: GLASS_BORDER, marginVertical: 16, overflow: "hidden", alignItems: "center", justifyContent: "center" },
  pin: { width: 30, height: 30, borderRadius: 15, backgroundColor: INK2, alignItems: "center", justifyContent: "center" },
});

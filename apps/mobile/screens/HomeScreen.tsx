import { useState } from "react";
import { Platform, StatusBar, StyleSheet, Text, View, ScrollView, TouchableOpacity } from "react-native";
import { places, formatKes, formatCount, followerCount, categoryLabel, categoryColor } from "@karibu/shared";
import { loadFollowing } from "../storage";
import BottomNav from "../components/BottomNav";
import Icon from "../components/Icon";
import { INK, INK2, MUTED, GLASS, GLASS_BORDER } from "../theme";

export default function HomeScreen({ navigate }: any) {
  const [cat, setCat] = useState("All");
  const followingIds = loadFollowing();
  const filtered = cat === "All" ? places : places.filter((p: any) => p.category === cat.toLowerCase().replace(/s$/, ""));
  return (
    <View style={styles.root}>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <View>
            <Text style={styles.small}>Good morning</Text>
            <Text style={styles.title}>Karibu</Text>
          </View>
          <TouchableOpacity style={styles.iconBtn} onPress={() => navigate("notifications")}>
            <Icon name="bell" size={20} color={INK2} />
          </TouchableOpacity>
        </View>
        <TouchableOpacity style={styles.search} onPress={() => navigate("search")}>
          <Icon name="search" size={18} color={MUTED} />
          <Text style={{ flex: 1, fontSize: 14, color: MUTED }}>Search hotels, clinics, hospitals…</Text>
        </TouchableOpacity>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 8, paddingVertical: 4 }}>
          {["All", "Hotels", "Clinics", "Hospitals", "Emergency"].map((c) => (
            <TouchableOpacity key={c} style={[styles.chip, cat === c && styles.chipActive]} onPress={() => c === "Emergency" ? navigate("emergency") : setCat(c)}>
              <Text style={[styles.chipText, cat === c && styles.chipTextActive]}>{c}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
        <View style={styles.hero}>
          <Text style={styles.heroEyebrow}>Nearby now</Text>
          <Text style={styles.heroTitle}>Find care & stays around Kakuma</Text>
          <Text style={styles.heroSub}>Verified hotels, clinics and hospitals within 5 km.</Text>
        </View>
        <View style={styles.sectionHead}>
          <Text style={styles.h2}>Nearby places</Text>
          <TouchableOpacity onPress={() => navigate("search")}><Text style={styles.link}>See all</Text></TouchableOpacity>
        </View>
        <View style={{ gap: 10 }}>
          {filtered.map((p: any) => (
            <TouchableOpacity key={p.id} style={styles.listItem} onPress={() => navigate("place", { id: p.id })}>
              <View style={[styles.thumbInner, { backgroundColor: categoryColor(p.category) }]}>
                <Icon name={p.category === "hotel" ? "building" : p.category === "clinic" ? "clinic" : "shield"} size={20} color="#fff" />
              </View>
              <View style={{ flex: 1, minWidth: 0 }}>
                <View style={styles.row}>
                  <Text style={styles.placeName}>{p.name}</Text>
                  <View style={[styles.tag, { backgroundColor: p.category === "hotel" ? "#fff3dc" : p.category === "clinic" ? "#dff6ea" : "#e3f0ff" }]}>
                    <Text style={[styles.tagText, { color: categoryColor(p.category) === "#F5A524" ? "#8a5200" : categoryColor(p.category) === "#2FCB8C" ? "#0b5a41" : "#14508c" }]}>{categoryLabel(p.category)}</Text>
                  </View>
                </View>
                <Text style={styles.small}>{p.address} · {p.distanceKm} km · {formatCount(followerCount(p, followingIds))} followers</Text>
                <View style={styles.row}>
                  <View style={{ flexDirection: "row", alignItems: "center", gap: 4 }}>
                    <Text style={{ color: "#f5a524", fontSize: 14 }}>★</Text>
                    <Text style={styles.small}>{p.rating} ({p.reviewCount})</Text>
                  </View>
                  <Text style={[styles.small, { color: p.openNow ? "#0b7a52" : MUTED, fontWeight: "600" }]}>{p.openNow ? "Open now" : "Closed"}</Text>
                </View>
              </View>
            </TouchableOpacity>
          ))}
        </View>
        <Text style={styles.footer}>Shared logic · {formatKes(1500)}</Text>
      </ScrollView>
      <BottomNav navigate={navigate} active="home" />
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: "#f5f4ef", paddingTop: Platform.OS === "android" ? StatusBar.currentHeight ?? 24 : 0 },
  scroll: { padding: 20, paddingTop: 20, paddingBottom: 120 },
  header: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginBottom: 16 },
  small: { fontSize: 12.5, color: MUTED, lineHeight: 18 },
  title: { fontSize: 28, fontWeight: "700", color: INK, letterSpacing: -0.5 },
  iconBtn: { width: 44, height: 44, borderRadius: 16, backgroundColor: GLASS, borderWidth: 1, borderColor: GLASS_BORDER, alignItems: "center", justifyContent: "center" },
  search: { flexDirection: "row", alignItems: "center", gap: 10, paddingHorizontal: 14, height: 48, borderRadius: 16, backgroundColor: GLASS, borderWidth: 1, borderColor: GLASS_BORDER, marginBottom: 16 },
  chip: { paddingHorizontal: 14, paddingVertical: 9, borderRadius: 999, backgroundColor: GLASS, borderWidth: 1, borderColor: GLASS_BORDER },
  chipActive: { backgroundColor: INK2, borderColor: INK2 },
  chipText: { fontSize: 12.5, fontWeight: "600", color: INK },
  chipTextActive: { color: "#fff" },
  hero: { borderRadius: 30, padding: 22, marginTop: 12, marginBottom: 20, backgroundColor: "#17805e" },
  heroEyebrow: { fontSize: 11, fontWeight: "700", color: "rgba(255,255,255,0.9)", textTransform: "uppercase", letterSpacing: 1, marginBottom: 4 },
  heroTitle: { fontSize: 22, fontWeight: "700", color: "#fff", letterSpacing: -0.4, marginBottom: 6 },
  heroSub: { fontSize: 13, color: "rgba(255,255,255,0.9)" },
  sectionHead: { flexDirection: "row", alignItems: "baseline", justifyContent: "space-between", marginBottom: 10, marginTop: 4 },
  h2: { fontSize: 19, fontWeight: "700", color: INK, letterSpacing: -0.2 },
  link: { fontSize: 12.5, fontWeight: "600", color: "#0b5a41" },
  row: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", gap: 8, flexWrap: "wrap" },
  listItem: { flexDirection: "row", alignItems: "center", gap: 12, padding: 12, borderRadius: 20, backgroundColor: GLASS, borderWidth: 1, borderColor: GLASS_BORDER },
  thumbInner: { width: 46, height: 46, borderRadius: 15, alignItems: "center", justifyContent: "center" },
  placeName: { fontWeight: "700", fontSize: 14, color: INK, flex: 1, flexShrink: 1, minWidth: 0 },
  tag: { paddingHorizontal: 9, paddingVertical: 4, borderRadius: 999, flexShrink: 0 },
  tagText: { fontSize: 10.5, fontWeight: "700" },
  footer: { fontSize: 12, color: MUTED, textAlign: "center", marginTop: 20 },
});

import { StatusBar } from "expo-status-bar";
import { StyleSheet, Text, View, FlatList, ScrollView, TouchableOpacity, TextInput } from "react-native";
import { Place, formatKes, categoryLabel, categoryColor } from "@karibu/shared";

const places: Place[] = [
  { id: "1", name: "Kakuma Gardens Hotel", category: "hotel", address: "Kakuma Town", distanceKm: 1.2, rating: 4.6, reviewCount: 128, openNow: true, verified: true },
  { id: "2", name: "Hope Clinic", category: "clinic", address: "Kakuma Mission", distanceKm: 2.4, rating: 4.8, reviewCount: 94, openNow: true, verified: true },
  { id: "3", name: "Kakuma District Hospital", category: "hospital", address: "Kakuma", distanceKm: 3.1, rating: 4.3, reviewCount: 210, openNow: true, verified: true },
  { id: "4", name: "Sunrise Inn", category: "hotel", address: "Kakuma 3", distanceKm: 0.8, rating: 4.2, reviewCount: 56, openNow: false, verified: true },
];

const emoji: Record<string, string> = { hotel: "🏨", clinic: "🏥", hospital: " " };

export default function App() {
  return (
    <View style={styles.root}>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.small}>Good morning</Text>
            <Text style={styles.title}>Karibu</Text>
          </View>
          <View style={styles.iconBtn}>
            <Text style={{ fontSize: 18 }}>🔔</Text>
          </View>
        </View>

        {/* Search */}
        <View style={styles.search}>
          <Text style={{ color: "#3f5e53", fontSize: 16 }}>🔍</Text>
          <TextInput placeholder="Search hotels, clinics, hospitals…" placeholderTextColor="#7a948a" style={styles.searchInput} />
        </View>

        {/* Chips */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 8, paddingVertical: 4 }}>
          {["All", "Hotels", "Clinics", "Hospitals", "Emergency"].map((c, i) => (
            <TouchableOpacity key={c} style={[styles.chip, i === 0 && styles.chipActive]}>
              <Text style={[styles.chipText, i === 0 && styles.chipTextActive]}>{c}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Hero */}
        <View style={styles.hero}>
          <Text style={styles.heroEyebrow}>Nearby now</Text>
          <Text style={styles.heroTitle}>Find care & stays around Kakuma</Text>
          <Text style={styles.heroSub}>Verified hotels, clinics and hospitals within 5 km.</Text>
        </View>

        {/* Section head */}
        <View style={styles.sectionHead}>
          <Text style={styles.h2}>Nearby places</Text>
          <Text style={styles.link}>See all</Text>
        </View>

        {/* List */}
        <View style={{ gap: 10 }}>
          {places.map((p) => (
            <TouchableOpacity key={p.id} style={styles.listItem}>
              <View style={[styles.thumb, { backgroundColor: "transparent" }]}>
                <View style={[styles.thumbInner, { backgroundColor: categoryColor(p.category) }]}>
                  <Text style={{ fontSize: 18 }}>{emoji[p.category]}</Text>
                </View>
              </View>
              <View style={{ flex: 1, minWidth: 0 }}>
                <View style={styles.row}>
                  <Text style={styles.placeName}>{p.name}</Text>
                  <View style={[styles.tag, { backgroundColor: p.category === "hotel" ? "#fff3dc" : p.category === "clinic" ? "#dff6ea" : "#e3f0ff" }]}>
                    <Text style={[styles.tagText, { color: categoryColor(p.category) === "#F5A524" ? "#8a5200" : categoryColor(p.category) === "#2FCB8C" ? "#0b5a41" : "#14508c" }]}>{categoryLabel(p.category)}</Text>
                  </View>
                </View>
                <Text style={styles.small}>{p.address} · {p.distanceKm} km</Text>
                <View style={styles.row}>
                  <Text style={styles.small}>⭐ {p.rating} ({p.reviewCount})</Text>
                  <Text style={[styles.small, { color: p.openNow ? "#0b7a52" : "#3f5e53", fontWeight: "600" }]}>{p.openNow ? "● Open now" : "Closed"}</Text>
                </View>
              </View>
            </TouchableOpacity>
          ))}
        </View>

        <Text style={styles.footer}>Shared logic · {formatKes(1500)}</Text>
      </ScrollView>

      {/* Bottom nav */}
      <View style={styles.bottomNav}>
        <TouchableOpacity style={styles.navItem}><Text style={styles.navIconActive}>🏠</Text></TouchableOpacity>
        <TouchableOpacity style={styles.navItem}><Text style={styles.navIcon}>🔍</Text></TouchableOpacity>
        <TouchableOpacity style={styles.navFab}><Text style={{ color: "#0b3b2e", fontSize: 22, fontWeight: "700" }}>＋</Text></TouchableOpacity>
        <TouchableOpacity style={styles.navItem}><Text style={styles.navIcon}>🔖</Text></TouchableOpacity>
        <TouchableOpacity style={styles.navItem}><Text style={styles.navIcon}>👤</Text></TouchableOpacity>
      </View>

      <StatusBar style="dark" />
    </View>
  );
}

const INK = "#0b3b2e";
const INK2 = "#0f4a38";
const MUTED = "#3f5e53";
const GLASS = "rgba(255,255,255,0.46)";
const GLASS_BORDER = "rgba(255,255,255,0.8)";

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: "#f5f4ef" },
  scroll: { padding: 20, paddingTop: 56, paddingBottom: 120 },
  header: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginBottom: 16 },
  small: { fontSize: 12.5, color: MUTED, lineHeight: 1.45 },
  title: { fontFamily: "SpaceGrotesk", fontSize: 28, fontWeight: "700", color: INK, letterSpacing: -0.5 },
  iconBtn: { width: 44, height: 44, borderRadius: 16, backgroundColor: GLASS, borderWidth: 1, borderColor: GLASS_BORDER, alignItems: "center", justifyContent: "center", shadowColor: INK2, shadowOpacity: 0.1, shadowRadius: 10, shadowOffset: { width: 0, height: 6 }, elevation: 3 },
  search: { flexDirection: "row", alignItems: "center", gap: 10, paddingHorizontal: 14, height: 48, borderRadius: 16, backgroundColor: GLASS, borderWidth: 1, borderColor: GLASS_BORDER, marginBottom: 16, shadowColor: INK2, shadowOpacity: 0.08, shadowRadius: 6, shadowOffset: { width: 0, height: 4 }, elevation: 2 },
  searchInput: { flex: 1, fontSize: 14, color: INK },
  chip: { paddingHorizontal: 14, paddingVertical: 9, borderRadius: 999, backgroundColor: GLASS, borderWidth: 1, borderColor: GLASS_BORDER, shadowColor: INK2, shadowOpacity: 0.08, shadowRadius: 6, shadowOffset: { width: 0, height: 4 }, elevation: 2 },
  chipActive: { backgroundColor: INK2, borderColor: INK2 },
  chipText: { fontSize: 12.5, fontWeight: "600", color: INK },
  chipTextActive: { color: "#fff" },
  hero: { borderRadius: 30, padding: 22, marginTop: 12, marginBottom: 20, backgroundColor: "#17805e", shadowColor: INK2, shadowOpacity: 0.25, shadowRadius: 16, shadowOffset: { width: 0, height: 10 }, elevation: 6, overflow: "hidden" },
  heroEyebrow: { fontSize: 11, fontWeight: "700", color: "rgba(255,255,255,0.9)", textTransform: "uppercase", letterSpacing: 1, marginBottom: 4 },
  heroTitle: { fontSize: 22, fontWeight: "700", color: "#fff", letterSpacing: -0.4, marginBottom: 6 },
  heroSub: { fontSize: 13, color: "rgba(255,255,255,0.9)" },
  sectionHead: { flexDirection: "row", alignItems: "baseline", justifyContent: "space-between", marginBottom: 10, marginTop: 4 },
  h2: { fontSize: 19, fontWeight: "700", color: INK, letterSpacing: -0.2 },
  link: { fontSize: 12.5, fontWeight: "600", color: "#0b5a41" },
  row: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", gap: 8 },
  listItem: { flexDirection: "row", alignItems: "center", gap: 12, padding: 12, borderRadius: 20, backgroundColor: GLASS, borderWidth: 1, borderColor: GLASS_BORDER, shadowColor: INK2, shadowOpacity: 0.08, shadowRadius: 6, shadowOffset: { width: 0, height: 4 }, elevation: 2 },
  thumb: { width: 46, height: 46, borderRadius: 15, alignItems: "center", justifyContent: "center" },
  thumbInner: { width: 46, height: 46, borderRadius: 15, alignItems: "center", justifyContent: "center" },
  placeName: { fontWeight: "700", fontSize: 14, color: INK, flex: 1 },
  tag: { paddingHorizontal: 9, paddingVertical: 4, borderRadius: 999 },
  tagText: { fontSize: 10.5, fontWeight: "700" },
  footer: { fontSize: 12, color: MUTED, textAlign: "center", marginTop: 20 },
  bottomNav: { position: "absolute", left: 16, right: 16, bottom: 18, height: 68, paddingHorizontal: 22, borderRadius: 34, flexDirection: "row", alignItems: "center", justifyContent: "space-between", backgroundColor: "rgba(11,59,46,0.88)", borderWidth: 1, borderColor: "rgba(255,255,255,0.18)", shadowColor: INK, shadowOpacity: 0.35, shadowRadius: 16, shadowOffset: { width: 0, height: 8 }, elevation: 10 },
  navItem: { padding: 8 },
  navIcon: { fontSize: 20, color: "rgba(255,255,255,0.8)" },
  navIconActive: { fontSize: 20, color: "#5be3a8" },
  navFab: { marginTop: -30, width: 62, height: 62, borderRadius: 31, alignItems: "center", justifyContent: "center", backgroundColor: "#2fcb8c", borderWidth: 4, borderColor: "rgba(255,255,255,0.7)", shadowColor: "#2fcb8c", shadowOpacity: 0.45, shadowRadius: 13, shadowOffset: { width: 0, height: 7 }, elevation: 8 },
});

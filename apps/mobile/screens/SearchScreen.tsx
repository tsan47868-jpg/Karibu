import { useState } from "react";
import { StyleSheet, Text, View, ScrollView, TouchableOpacity, TextInput } from "react-native";
import { places, categoryLabel, categoryColor, formatCount, followerCount } from "@karibu/shared";
import { loadFollowing } from "../storage";
import BottomNav from "../components/BottomNav";
import MapboxMap from "../components/MapboxMap";
import Icon from "../components/Icon";
import { INK, INK2, MUTED, GLASS, GLASS_BORDER } from "../theme";

export default function SearchScreen({ navigate }: any) {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("All");
  const followingIds = loadFollowing();
  const filtered = places.filter((p: any) => {
    const matchQ = !q || p.name.toLowerCase().includes(q.toLowerCase()) || p.address.toLowerCase().includes(q.toLowerCase());
    const matchC = cat === "All" || p.category === cat.toLowerCase().replace(/s$/, "");
    return matchQ && matchC;
  });
  return (
    <View style={styles.root}>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <Text style={styles.title}>Search</Text>
        <View style={styles.search}>
          <Icon name="search" size={18} color={MUTED} />
          <TextInput value={q} onChangeText={setQ} placeholder="Search…" placeholderTextColor={MUTED} style={styles.input} />
        </View>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 8, paddingVertical: 4 }}>
          {["All", "Hotels", "Clinics", "Hospitals"].map((c) => (
            <TouchableOpacity key={c} style={[styles.chip, cat === c && styles.chipActive]} onPress={() => setCat(c)}>
              <Text style={[styles.chipText, cat === c && styles.chipTextActive]}>{c}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
        <MapboxMap placeIds={filtered.map((p: any) => p.id)} />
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
              </View>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
      <BottomNav navigate={navigate} active="search" />
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: "#f5f4ef" },
  scroll: { padding: 20, paddingTop: 56, paddingBottom: 120 },
  title: { fontSize: 28, fontWeight: "700", color: INK, marginBottom: 12 },
  search: { flexDirection: "row", alignItems: "center", gap: 10, paddingHorizontal: 14, height: 48, borderRadius: 16, backgroundColor: GLASS, borderWidth: 1, borderColor: GLASS_BORDER, marginBottom: 12 },
  input: { flex: 1, fontSize: 14, color: INK },
  chip: { paddingHorizontal: 14, paddingVertical: 9, borderRadius: 999, backgroundColor: GLASS, borderWidth: 1, borderColor: GLASS_BORDER },
  chipActive: { backgroundColor: INK2, borderColor: INK2 },
  chipText: { fontSize: 12.5, fontWeight: "600", color: INK },
  chipTextActive: { color: "#fff" },
  map: { position: "relative", height: 220, borderRadius: 26, backgroundColor: "#eaf8f0", borderWidth: 1, borderColor: GLASS_BORDER, marginBottom: 16, overflow: "hidden" },
  pin: { position: "absolute", width: 30, height: 30, borderRadius: 15, backgroundColor: INK2, alignItems: "center", justifyContent: "center" },
  row: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", gap: 8, flexWrap: "wrap" },
  listItem: { flexDirection: "row", alignItems: "center", gap: 12, padding: 12, borderRadius: 20, backgroundColor: GLASS, borderWidth: 1, borderColor: GLASS_BORDER },
  thumbInner: { width: 46, height: 46, borderRadius: 15, alignItems: "center", justifyContent: "center" },
  placeName: { fontWeight: "700", fontSize: 14, color: INK, flex: 1 },
  tag: { paddingHorizontal: 9, paddingVertical: 4, borderRadius: 999 },
  tagText: { fontSize: 10.5, fontWeight: "700" },
  small: { fontSize: 12.5, color: MUTED },
});

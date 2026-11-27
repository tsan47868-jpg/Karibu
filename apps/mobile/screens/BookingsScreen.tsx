import { useState, useEffect } from "react";
import { StyleSheet, Text, View, ScrollView, TouchableOpacity } from "react-native";
import { loadBookings, saveBookings } from "../storage";
import { formatKes } from "@karibu/shared";
import BottomNav from "../components/BottomNav";
import { INK, INK2, MUTED, GLASS, GLASS_BORDER } from "../theme";

export default function BookingsScreen({ navigate }: any) {
  const [items, setItems] = useState<any[]>([]);
  const [tab, setTab] = useState("upcoming");
  useEffect(() => { setItems(loadBookings()); }, []);
  const cancel = (id: string) => {
    const next = items.map((b) => b.id === id ? { ...b, status: "cancelled" } : b);
    setItems(next); saveBookings(next);
  };
  const filtered = items.filter((b) => {
    if (tab === "upcoming") return b.status === "pending" || b.status === "confirmed";
    if (tab === "completed") return b.status === "completed";
    return b.status === "cancelled";
  });
  return (
    <View style={styles.root}>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <Text style={styles.title}>My bookings</Text>
        <View style={styles.tabs}>
          {["upcoming", "completed", "cancelled"].map((t) => (
            <TouchableOpacity key={t} style={[styles.tab, tab === t && styles.tabActive]} onPress={() => setTab(t)}>
              <Text style={[styles.tabText, tab === t && styles.tabTextActive]}>{t}</Text>
            </TouchableOpacity>
          ))}
        </View>
        {filtered.length === 0 ? <Text style={styles.small}>No bookings here.</Text> : filtered.map((b) => (
          <View key={b.id} style={styles.card}>
            <View style={styles.row}>
              <Text style={styles.cardTitle}>{b.placeName}</Text>
              <View style={styles.tag}><Text style={styles.tagText}>{b.status}</Text></View>
            </View>
            <Text style={styles.small}>{b.startDate}{b.endDate ? ` → ${b.endDate}` : ""}</Text>
            <Text style={styles.small}>{formatKes(b.amountKes)} · {b.reference}</Text>
            {b.status !== "cancelled" && b.status !== "completed" && (
              <TouchableOpacity style={styles.btnGhost} onPress={() => cancel(b.id)}>
                <Text style={styles.btnGhostText}>Cancel</Text>
              </TouchableOpacity>
            )}
          </View>
        ))}
      </ScrollView>
      <BottomNav navigate={navigate} active="bookings" />
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: "#f5f4ef" },
  scroll: { padding: 20, paddingTop: 56, paddingBottom: 120 },
  title: { fontSize: 24, fontWeight: "700", color: INK, marginBottom: 12 },
  tabs: { flexDirection: "row", gap: 8, marginBottom: 12 },
  tab: { paddingHorizontal: 14, paddingVertical: 9, borderRadius: 999, backgroundColor: GLASS, borderWidth: 1, borderColor: GLASS_BORDER },
  tabActive: { backgroundColor: INK2, borderColor: INK2 },
  tabText: { fontSize: 12.5, fontWeight: "600", color: INK },
  tabTextActive: { color: "#fff" },
  card: { padding: 12, borderRadius: 20, backgroundColor: GLASS, borderWidth: 1, borderColor: GLASS_BORDER, marginBottom: 10 },
  row: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", gap: 8, marginBottom: 4 },
  cardTitle: { fontWeight: "700", fontSize: 14, color: INK },
  tag: { paddingHorizontal: 9, paddingVertical: 4, borderRadius: 999, backgroundColor: "#dff6ea" },
  tagText: { fontSize: 10.5, fontWeight: "700", color: "#0b5a41" },
  small: { fontSize: 12.5, color: MUTED, marginTop: 2 },
  btnGhost: { marginTop: 8, height: 36, borderRadius: 999, backgroundColor: GLASS, borderWidth: 1, borderColor: GLASS_BORDER, alignItems: "center", justifyContent: "center", paddingHorizontal: 16 },
  btnGhostText: { color: INK, fontWeight: "600", fontSize: 12 },
});
